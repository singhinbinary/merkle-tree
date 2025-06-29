const hre = require("hardhat");

async function main() {
  const root = "0x..."; // Replace with actual root from previous script
  const MerkleTreeVerifier = await hre.ethers.getContractFactory(
    "MerkleTreeVerifier"
  );
  const contract = await MerkleTreeVerifier.deploy(root);
  await contract.deployed();
  console.log("Contract deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
