// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.17;

// Re-exports core T-REX 4.1.3 contracts from pinned git submodule (lib/T-REX @ 0fa344b)
import "../../lib/T-REX/contracts/token/Token.sol";
import "../../lib/T-REX/contracts/registry/implementation/IdentityRegistry.sol";
import "../../lib/T-REX/contracts/registry/implementation/IdentityRegistryStorage.sol";
import "../../lib/T-REX/contracts/registry/implementation/ClaimTopicsRegistry.sol";
import "../../lib/T-REX/contracts/registry/implementation/TrustedIssuersRegistry.sol";
import "../../lib/T-REX/contracts/compliance/modular/ModularCompliance.sol";
import "../../lib/T-REX/contracts/compliance/modular/modules/CountryAllowModule.sol";
import "../../lib/T-REX/contracts/compliance/modular/modules/CountryRestrictModule.sol";
import "../../lib/T-REX/contracts/compliance/modular/modules/SupplyLimitModule.sol";
import "../../lib/T-REX/contracts/proxy/TokenProxy.sol";
import "../../lib/T-REX/contracts/proxy/IdentityRegistryProxy.sol";
import "../../lib/T-REX/contracts/proxy/IdentityRegistryStorageProxy.sol";
import "../../lib/T-REX/contracts/proxy/ClaimTopicsRegistryProxy.sol";
import "../../lib/T-REX/contracts/proxy/TrustedIssuersRegistryProxy.sol";
import "../../lib/T-REX/contracts/proxy/ModularComplianceProxy.sol";
import "../../lib/T-REX/contracts/proxy/authority/TREXImplementationAuthority.sol";
