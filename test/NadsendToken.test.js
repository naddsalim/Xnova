const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NadsendToken", function () {
  async function deployToken() {
    const [owner, recipient] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("NadsendToken");
    const token = await Token.deploy();
    await token.waitForDeployment();
    return { token, owner, recipient };
  }

  it("sets the intended name and symbol", async function () {
    const { token } = await deployToken();
    expect(await token.name()).to.equal("NADSEND");
    expect(await token.symbol()).to.equal("NAD");
  });

  it("mints exactly 100 million tokens to the deployer", async function () {
    const { token, owner } = await deployToken();
    const supply = ethers.parseUnits("100000000", 18);
    expect(await token.totalSupply()).to.equal(supply);
    expect(await token.balanceOf(owner.address)).to.equal(supply);
    expect(await token.decimals()).to.equal(18n);
  });

  it("supports ordinary ERC-20 transfers", async function () {
    const { token, owner, recipient } = await deployToken();
    await token.transfer(recipient.address, ethers.parseUnits("25", 18));
    expect(await token.balanceOf(recipient.address)).to.equal(ethers.parseUnits("25", 18));
  });

  it("does not expose an owner mint function", async function () {
    const { token } = await deployToken();
    expect(token.interface.fragments.some((fragment) =>
      fragment.type === "function" && fragment.name === "mint"
    )).to.equal(false);
  });
});
