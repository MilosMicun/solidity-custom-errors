# DAY 41 — Solidity Custom Errors

This project demonstrates protocol-grade failure handling using **Solidity custom errors**, enforcing safe state transitions and protecting contract invariants.

Built with Hardhat and invariant-focused tests.

---

## Overview

Smart contracts are state machines. Every function attempts a **state transition**:

oldState → newState

yaml
Copy code

Custom errors act as **safety guards**, preventing invalid transitions from ever being committed to Ethereum global state.

If a transition is invalid → execution reverts → state remains unchanged.

This guarantees protocol integrity.

---

## Contract: ErrorsDemo.sol

### Storage Layout

slot 0 → uint256 balance

yaml
Copy code

Persistent storage representing protocol state.

---

### Custom Error

```solidity
error InsufficientBalance(uint256 requested, uint256 available);
When triggered, the EVM returns:

arduino
Copy code
4-byte selector + ABI-encoded parameters
This is:

gas efficient

machine-readable

deterministic for integrations and frontends

State Transitions
deposit(uint256 amount)
solidity
Copy code
balance += amount;
Effects:

SLOAD (read storage)

ADD

SSTORE (write storage)

Valid state transition.

withdraw(uint256 amount)
Protected state transition:

solidity
Copy code
if (amount > balance) {
    revert InsufficientBalance(amount, balance);
}

balance -= amount;
Invariant enforced:

nginx
Copy code
balance ≥ 0
Invalid transitions are rejected atomically.

Atomic Revert Guarantee (EVM-level)
When revert executes:

all storage writes are discarded

state returns to exact previous value

no partial execution persists

remaining gas is refunded

This protects Ethereum global state consistency.

Why Custom Errors (instead of revert strings)
Custom errors:

reduce bytecode size

reduce gas cost

provide structured failure data

improve frontend and protocol integration

Used by production protocols like:

Uniswap

Aave

OpenZeppelin

Tests (Invariant Verification)
Tests verify protocol safety:

deposit correctly updates storage

withdraw reverts when invariant violated

withdraw succeeds when valid

Run tests:

bash
Copy code
npx hardhat test
Key Protocol Concepts Demonstrated
invariant enforcement

atomic state transitions

revert safety guarantees

storage protection

structured failure signaling

Tech Stack
Solidity ^0.8.20

Hardhat

ethers.js

chai

Author
Protocol engineering learning path — from EVM fundamentals to production-grade smart contracts.