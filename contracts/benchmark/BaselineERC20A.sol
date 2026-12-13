// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title BaselineERC20A
 * @notice Minimal ERC-20 baseline WITHOUT access control.
 *         Intended strictly for gas and bytecode benchmarking against security token standards.
 *         DO NOT deploy in production (mint is intentionally unrestricted for baseline comparison).
 */
contract BaselineERC20A is ERC20 {
    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) {}

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
