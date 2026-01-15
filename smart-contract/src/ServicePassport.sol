// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "openzeppelin-contracts/contracts/token/ERC721/ERC721.sol";
import {Ownable} from "openzeppelin-contracts/contracts/access/Ownable.sol";
import {IERC20} from "openzeppelin-contracts/contracts/token/ERC20/IERC20.sol";
import {ReentrancyGuard} from "openzeppelin-contracts/contracts/utils/ReentrancyGuard.sol";

contract ServicePassport is ERC721, Ownable, ReentrancyGuard {
    enum Status {
        Active,
        ClaimRequested,
        ResolvedPaid,
        ResolvedReturned
    }

    struct Passport {
        address issuer;
        uint256 escrowAmount;
        Status status;
        string metadataURI;
    }

    struct ServiceEvent {
        uint64 timestamp;
        address actor;
        string note;
    }

    IERC20 public immutable idrx;
    uint256 private _nextId;

    mapping(uint256 => Passport) public passports;
    mapping(uint256 => ServiceEvent[]) private _events;

    event PassportIssued(uint256 indexed tokenId, address indexed to, address indexed issuer, uint256 escrowAmount, string metadataURI);
    event ServiceLogged(uint256 indexed tokenId, address indexed actor, string note);
    event ClaimOpened(uint256 indexed tokenId, address indexed by);
    event ClaimResolved(uint256 indexed tokenId, address indexed resolver, bool approved, uint256 releasedAmount);

    constructor(address idrxToken) ERC721("GarantID Passport", "GRTID") Ownable(msg.sender) {
        require(idrxToken != address(0), "IDRX address required");
        idrx = IERC20(idrxToken);
        _nextId = 1;
    }

    function issuePassport(address to, string calldata metadataURI, uint256 escrowAmount) external nonReentrant returns (uint256 tokenId) {
        require(to != address(0), "invalid recipient");

        tokenId = _nextId++;
        passports[tokenId] = Passport({
            issuer: msg.sender,
            escrowAmount: escrowAmount,
            status: Status.Active,
            metadataURI: metadataURI
        });

        if (escrowAmount > 0) {
            bool ok = idrx.transferFrom(msg.sender, address(this), escrowAmount);
            require(ok, "escrow transfer failed");
        }

        _safeMint(to, tokenId);
        emit PassportIssued(tokenId, to, msg.sender, escrowAmount, metadataURI);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_tokenExists(tokenId), "nonexistent token");
        return passports[tokenId].metadataURI;
    }

    function logService(uint256 tokenId, string calldata note) external {
        require(_tokenExists(tokenId), "nonexistent token");
        Passport memory p = passports[tokenId];
        require(msg.sender == p.issuer || msg.sender == ownerOf(tokenId), "not authorized");
        _events[tokenId].push(ServiceEvent({
            timestamp: uint64(block.timestamp),
            actor: msg.sender,
            note: note
        }));
        emit ServiceLogged(tokenId, msg.sender, note);
    }

    function openClaim(uint256 tokenId) external {
        require(_tokenExists(tokenId), "nonexistent token");
        require(ownerOf(tokenId) == msg.sender, "only holder");
        Passport storage p = passports[tokenId];
        require(p.status == Status.Active, "not active");
        p.status = Status.ClaimRequested;
        emit ClaimOpened(tokenId, msg.sender);
    }

    function resolveClaim(uint256 tokenId, bool approveClaim) external nonReentrant {
        require(_tokenExists(tokenId), "nonexistent token");
        Passport storage p = passports[tokenId];
        require(msg.sender == p.issuer, "only issuer");
        require(p.status == Status.ClaimRequested, "no active claim");

        uint256 amount = p.escrowAmount;
        p.escrowAmount = 0;

        if (approveClaim) {
            p.status = Status.ResolvedPaid;
            if (amount > 0) {
                bool ok = idrx.transfer(ownerOf(tokenId), amount);
                require(ok, "release failed");
            }
        } else {
            p.status = Status.ResolvedReturned;
            if (amount > 0) {
                bool ok = idrx.transfer(p.issuer, amount);
                require(ok, "revert failed");
            }
        }

        emit ClaimResolved(tokenId, msg.sender, approveClaim, amount);
    }

    function _tokenExists(uint256 tokenId) internal view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }

    function serviceEvents(uint256 tokenId) external view returns (ServiceEvent[] memory) {
        require(_tokenExists(tokenId), "nonexistent token");
        return _events[tokenId];
    }
}
