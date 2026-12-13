// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BaselineERC20B
 * @notice Minimal ERC-20 baseline WITH Ownable access control on minting.
 *         Intended strictly for gas and bytecode benchmarking against security token standards.
 */
contract BaselineERC20B is ERC20, Ownable {
    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) {}

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
