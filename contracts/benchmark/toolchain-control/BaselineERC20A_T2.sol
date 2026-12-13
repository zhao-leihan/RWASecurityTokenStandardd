// SPDX-License-Identifier: MIT
pragma solidity ^0.8.29;

import "@openzeppelin-v5/contracts/token/ERC20/ERC20.sol";

/**
 * @title BaselineERC20A_T2
 * @notice Toolchain-control ERC-20 baseline WITHOUT access control.
 *         Logic matches BaselineERC20A (T1) identically; compiled with solc 0.8.29
 *         (EVM cancun) and OpenZeppelin 5.2.0 solely to measure toolchain effects.
 */
contract BaselineERC20A_T2 is ERC20 {
    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) {}

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
