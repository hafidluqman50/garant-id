// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {ServicePassport} from "../src/ServicePassport.sol";

contract Deploy is Script {
    function run() external {
        address idrx = vm.envAddress("IDRX_ADDRESS");
        require(idrx != address(0), "IDRX_ADDRESS required");

        uint256 deployerKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerKey);
        ServicePassport passport = new ServicePassport(idrx);
        vm.stopBroadcast();

        console.log("ServicePassport deployed at", address(passport));
    }
}
