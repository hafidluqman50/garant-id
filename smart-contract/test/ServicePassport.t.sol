// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {ServicePassport} from "../src/ServicePassport.sol";
import {ERC20} from "openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";

contract MockIDRX is ERC20 {
    constructor() ERC20("Mock IDRX", "IDRX") {}
    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}

contract ServicePassportTest is Test {
    ServicePassport private passport;
    MockIDRX private idrx;

    address private merchant = address(0x1);
    address private customer = address(0x2);

    function setUp() public {
        idrx = new MockIDRX();
        passport = new ServicePassport(address(idrx));

        idrx.mint(merchant, 1_000 ether);
        vm.prank(merchant);
        idrx.approve(address(passport), type(uint256).max);
    }

    function testIssuePassportWithEscrow() public {
        vm.prank(merchant);
        uint256 tokenId = passport.issuePassport(customer, "ipfs://meta/1", 100 ether);

        assertEq(passport.ownerOf(tokenId), customer);
        (address issuer, uint256 escrowAmount, uint8 status, string memory uri) = _getPassport(tokenId);
        assertEq(issuer, merchant);
        assertEq(escrowAmount, 100 ether);
        assertEq(status, uint8(ServicePassport.Status.Active));
        assertEq(uri, "ipfs://meta/1");
        assertEq(idrx.balanceOf(address(passport)), 100 ether);
    }

    function testOpenAndApproveClaimReleasesEscrow() public {
        vm.prank(merchant);
        uint256 tokenId = passport.issuePassport(customer, "ipfs://meta/2", 80 ether);

        vm.prank(customer);
        passport.openClaim(tokenId);

        vm.prank(merchant);
        passport.resolveClaim(tokenId, true);

        (,, uint8 status,) = _getPassport(tokenId);
        assertEq(status, uint8(ServicePassport.Status.ResolvedPaid));
        assertEq(idrx.balanceOf(customer), 80 ether);
        assertEq(idrx.balanceOf(address(passport)), 0);
    }

    function testRejectClaimReturnsEscrowToIssuer() public {
        vm.prank(merchant);
        uint256 tokenId = passport.issuePassport(customer, "ipfs://meta/3", 50 ether);

        vm.prank(customer);
        passport.openClaim(tokenId);

        vm.prank(merchant);
        passport.resolveClaim(tokenId, false);

        (,, uint8 status,) = _getPassport(tokenId);
        assertEq(status, uint8(ServicePassport.Status.ResolvedReturned));
        assertEq(idrx.balanceOf(merchant), 1_000 ether); // returned full escrow
        assertEq(idrx.balanceOf(address(passport)), 0);
    }

    function testLogServiceAllowedForIssuerOrHolder() public {
        vm.prank(merchant);
        uint256 tokenId = passport.issuePassport(customer, "ipfs://meta/4", 0);

        vm.prank(customer);
        passport.logService(tokenId, "Customer added note");

        vm.prank(merchant);
        passport.logService(tokenId, "Issuer added note");

        ServicePassport.ServiceEvent[] memory eventsForToken = passport.serviceEvents(tokenId);
        assertEq(eventsForToken.length, 2);
        assertEq(eventsForToken[0].actor, customer);
        assertEq(eventsForToken[1].actor, merchant);
    }

    function testCannotResolveWithoutClaim() public {
        vm.prank(merchant);
        uint256 tokenId = passport.issuePassport(customer, "ipfs://meta/5", 10 ether);

        vm.prank(merchant);
        vm.expectRevert(bytes("no active claim"));
        passport.resolveClaim(tokenId, true);
    }

    function _getPassport(uint256 tokenId)
        internal
        view
        returns (address issuer, uint256 escrowAmount, uint8 status, string memory uri)
    {
        (address issuer_, uint256 escrowAmount_, ServicePassport.Status status_, string memory uri_) = passport.passports(tokenId);
        return (issuer_, escrowAmount_, uint8(status_), uri_);
    }
}
