// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ErrorsDemo {

    uint256 public balance;
    error InsufficientBalance(uint256 requsted, uint256 available);

    function deposit(uint256 amount) public {
        balance += amount;
    }

    function withdraw(uint256 amount) public {
        if (amount > balance){
            revert InsufficientBalance(amount, balance);
        }
        balance -= amount;
    }


}