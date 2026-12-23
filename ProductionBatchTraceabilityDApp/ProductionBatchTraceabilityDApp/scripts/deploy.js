const fs = require("fs");
const path = require("path");
const { ethers } = require("hardhat");

async function main() {
  const Factory = await ethers.getContractFactory("ProductionBatchTraceability");
  const contract = await Factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log("ProductionBatchTraceability deployed at:", address);

  const artifactPath = path.join(__dirname, "../artifacts/contracts/ProductionBatchTraceability.sol/ProductionBatchTraceability.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const out = { address, abi: artifact.abi, network: "Hardhat Local", chainId: 31337 };
  fs.writeFileSync(path.join(__dirname, "../frontend/contract-info.json"), JSON.stringify(out, null, 2));
  console.log("Saved address + ABI to frontend/contract-info.json");
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
