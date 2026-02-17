const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ErrorsDemo", function () {
        let contract;

            beforeEach(async function () {
                        const Factory = await ethers.getContractFactory("ErrorsDemo");
                        contract = await Factory.deploy();
                        await contract.waitForDeployment(); 
                  });

                 it("deposit increases balance", async function () {
                            await contract.deposit(100);
                            expect(await contract.balance()).to.equal(100);


                 });

                    it("deposit reverts on zero amount", async function () {
                           await expect(contract.deposit(0))
                           .to.be.revertedWithCustomError(contract, "ZeroAmount");
                 });

                 it("withdraw reverts with InsufficientBalance when amount > balance", async function () {

                            await expect(contract.withdraw(1)).to.be.revertedWithCustomError(contract, "InsufficientBalance");


                 })

                it("withdraw decreases balance when valid", async function () {
                            await contract.deposit(100);
                            await contract.withdraw(40);
                            expect(await contract.balance()).to.equal(60);



                });
            });
