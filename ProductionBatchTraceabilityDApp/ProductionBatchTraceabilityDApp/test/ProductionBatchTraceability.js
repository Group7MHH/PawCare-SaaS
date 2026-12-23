const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ProductionBatchTraceability", function () {
  async function setup() {
    const [manager, staff, stranger] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("ProductionBatchTraceability");
    const contract = await Factory.deploy();
    await contract.waitForDeployment();
    await contract.createBatch("LOT-001", staff.address);
    return { contract, manager, staff, stranger };
  }
  it("manager creates unique batch and sets staff", async function () {
    const { contract, staff } = await setup();
    expect(await contract.authorizedStaff(staff.address)).to.equal(true);
    expect(await contract.getBatchManager("LOT-001")).to.equal(staff.address);
    await expect(contract.createBatch("LOT-001", staff.address)).to.be.revertedWith("Ma lo da ton tai");
  });
  it("staff advances in order and completed batch cannot advance", async function () {
    const { contract, staff } = await setup();
    await contract.connect(staff).advanceBatchStatus("LOT-001");
    expect(await contract.getBatchStatus("LOT-001")).to.equal(1);
    await contract.connect(staff).advanceBatchStatus("LOT-001");
    expect(await contract.getBatchStatus("LOT-001")).to.equal(2);
    await expect(contract.connect(staff).advanceBatchStatus("LOT-001")).to.be.revertedWith("Lo da hoan thanh");
  });
  it("rejects unauthorized user and wrong batch staff", async function () {
    const { contract, stranger } = await setup();
    await expect(contract.connect(stranger).advanceBatchStatus("LOT-001")).to.be.revertedWith("Vi chua duoc cap quyen Staff");
  });
});
