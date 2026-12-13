// SPDX-License-Identifier: MIT
pragma solidity ^0.8.29;

import "@openzeppelin-v5/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin-v5/contracts/access/Ownable.sol";

/**
 * @title BaselineERC20B_T2
 * @notice Toolchain-control ERC-20 baseline WITH Ownable access control on minting.
 *         Logic matches BaselineERC20B (T1); compiled with solc 0.8.29 (EVM cancun)
 *         and OpenZeppelin 5.2.0 solely to measure toolchain effects.
 *         Difference vs T1: OZ v5 Ownable requires explicit initialOwner argument (msg.sender).
 */
contract BaselineERC20B_T2 is ERC20, Ownable {
    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) Ownable(msg.sender) {}

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
