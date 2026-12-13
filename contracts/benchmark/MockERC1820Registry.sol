// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/**
 * @title MockERC1820Registry
 * @notice Minimal local-test ERC-1820 registry to be etched at
 *         0x1820a4B7618BdE71Dce8cdc73aAB6C95905faD24 on simulated Hardhat networks
 *         so unmodified ConsenSys UniversalToken ERC-1400 contracts can register
 *         their ERC-1820 interface implementations.
 */
contract MockERC1820Registry {
    mapping(address => mapping(bytes32 => address)) internal _interfaces;
    mapping(address => address) internal _managers;

    event InterfaceImplementerSet(address indexed addr, bytes32 indexed interfaceHash, address indexed implementer);
    event ManagerChanged(address indexed addr, address indexed newManager);

    function setManager(address addr, address newManager) external {
        require(getManager(addr) == msg.sender, "Not the manager");
        _managers[addr] = newManager == addr ? address(0) : newManager;
        emit ManagerChanged(addr, newManager);
    }

    function getManager(address addr) public view returns (address) {
        address m = _managers[addr];
        return m == address(0) ? addr : m;
    }

    function setInterfaceImplementer(address addr, bytes32 interfaceHash, address implementer) external {
        address resolved = addr == address(0) ? msg.sender : addr;
        require(getManager(resolved) == msg.sender, "Not the manager");
        _interfaces[resolved][interfaceHash] = implementer;
        emit InterfaceImplementerSet(resolved, interfaceHash, implementer);
    }

    function getInterfaceImplementer(address addr, bytes32 interfaceHash) external view returns (address) {
        address resolved = addr == address(0) ? msg.sender : addr;
        return _interfaces[resolved][interfaceHash];
    }
}
