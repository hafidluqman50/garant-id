// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {MockIDRX} from "../src/MockIDRX.sol";

contract DeployMockIDRX is Script {
    function run() external {
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");
        address mintTo = vm.envOr("MINT_TO", address(0));
        uint256 mintAmount = vm.envOr("MINT_AMOUNT", uint256(0));

        vm.startBroadcast(deployerKey);
        MockIDRX token = new MockIDRX();
        if (mintTo != address(0) && mintAmount > 0) {
            token.mint(mintTo, mintAmount);
        }
        vm.stopBroadcast();

        console.log("MockIDRX deployed at", address(token));
        if (mintTo != address(0) && mintAmount > 0) {
            console.log("Minted to", mintTo);
            console.log("Minted amount", mintAmount);
        }
    }
}
