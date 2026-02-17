// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ErrorsDemo {

    uint256 public balance;
    error InsufficientBalance(uint256 requsted, uint256 available);
    error ZeroAmount();

    function deposit(uint256 amount) public {
        if(amount ==0) revert ZeroAmount();
        balance += amount;
    }

    function withdraw(uint256 amount) public {
        if (amount > balance){
            revert InsufficientBalance(amount, balance);
        }
        balance -= amount;
    }


}