const { ethers, network } = require("hardhat");

async function main() {
  if (network.name !== "bscTestnet" || network.config.chainId !== 97) {
    throw new Error("Safety stop: this script is restricted to BNB Smart Chain testnet (chain ID 97).");
  }
  if (!process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("Set DEPLOYER_PRIVATE_KEY in your local .env file. Never share it or commit it.");
  }

  const [deployer] = await ethers.getSigners();
  console.log("Testnet deployer:", deployer.address);

  const Token = await ethers.getContractFactory("NadsendToken");
  const token = await Token.deploy();
  await token.waitForDeployment();

  console.log("NADSEND testnet contract:", await token.getAddress());
  console.log("Network:", network.name, "(chain ID 97)");
  console.log("Total supply:", ethers.formatUnits(await token.totalSupply(), 18), "NAD");
  console.log("Owner balance:", ethers.formatUnits(await token.balanceOf(deployer.address), 18), "NAD");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
