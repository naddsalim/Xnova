// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// NADSEND (NAD) — fixed-supply ERC-20 token.
// No owner privileges, no additional minting, no transfer tax, and no blacklist.
// This source is a starting point for review and testnet deployment, not an audit.
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract NadsendToken is ERC20 {
    uint256 public constant MAX_SUPPLY = 100_000_000 * 10 ** 18;

    constructor() ERC20("NADSEND", "NAD") {
        _mint(msg.sender, MAX_SUPPLY);
    }
}
