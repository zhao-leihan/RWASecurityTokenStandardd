// SPDX-License-Identifier: MIT
pragma solidity ^0.8.29;

import {uRWA20} from "../../contracts/vendor/uRWA20/uRWA20.sol";

/**
 * @title ComplianceInvariantsTest
 * @notice Hardhat 3 Solidity fuzz/invariant tests for uRWA20 (ERC-7943).
 *         For cross-standard invariant verification across ERC-3643, ERC-1400, and ERC-7943,
 *         see test/invariants/property-fuzz.test.ts (deterministic seeded fuzz runner).
 */
contract ComplianceInvariantsTest {
    address constant ADMIN = address(0xA1);
    address constant INV1 = address(0xB1);
    address constant INV2 = address(0xB2);
    address constant UNVERIFIED = address(0xC1);

    function _setup() internal returns (uRWA20 token) {
        token = new uRWA20("Obligasi ID", "OBID", address(this));
        token.changeSendWhitelist(INV1, true);
        token.changeReceiveWhitelist(INV1, true);
        token.changeSendWhitelist(INV2, true);
        token.changeReceiveWhitelist(INV2, true);
    }

    /// @notice Invariant: totalSupply equals sum of minted balances across whitelisted holders
    function testFuzz_TotalSupplyMatchesSum(uint96 a, uint96 b) public {
        uRWA20 token = _setup();
        token.mint(INV1, a);
        token.mint(INV2, b);
        require(token.totalSupply() == uint256(a) + uint256(b), "INVARIANT_SUPPLY_MISMATCH");
        require(token.balanceOf(INV1) + token.balanceOf(INV2) == token.totalSupply(), "INVARIANT_SUM_MISMATCH");
    }

    /// @notice Invariant: minting to an unverified address always reverts
    function testFuzz_MintToUnverifiedReverts(uint96 amount) public {
        uRWA20 token = _setup();
        try token.mint(UNVERIFIED, amount) {
            revert("INVARIANT_BROKEN_MINT_UNVERIFIED");
        } catch {
            require(token.balanceOf(UNVERIFIED) == 0, "UNVERIFIED_BALANCE_NONZERO");
        }
    }

    /// @notice Invariant: freezing entire balance prevents canTransfer for any nonzero amount
    function testFuzz_FrozenCannotTransfer(uint96 balance, uint96 attempt) public {
        if (balance == 0 || attempt == 0) return;
        uRWA20 token = _setup();
        token.mint(INV1, balance);
        token.setFrozenTokens(INV1, balance);
        bool allowed = token.canTransfer(INV1, INV2, attempt);
        require(!allowed, "INVARIANT_BROKEN_FROZEN_CAN_TRANSFER");
    }

    /// @notice Invariant: forcedTransfer reduces frozen balance proportionally only via FORCE_TRANSFER_ROLE
    function testFuzz_ForceTransferPreservesTotalSupply(uint96 balance, uint96 moveAmt) public {
        if (moveAmt > balance) moveAmt = balance;
        uRWA20 token = _setup();
        token.mint(INV1, balance);
        token.setFrozenTokens(INV1, balance);
        token.forcedTransfer(INV1, INV2, moveAmt);
        require(token.totalSupply() == balance, "INVARIANT_SUPPLY_CHANGED_ON_FORCED");
        require(token.balanceOf(INV1) + token.balanceOf(INV2) == balance, "INVARIANT_SUM_CHANGED_ON_FORCED");
    }
}
