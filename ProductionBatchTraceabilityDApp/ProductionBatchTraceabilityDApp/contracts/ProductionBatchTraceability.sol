// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ProductionBatchTraceability {
    enum Status { Created, InProduction, Completed }

    struct Batch {
        bool exists;
        address batchManager;
        Status status;
        uint256 createdAt;
        uint256 updatedAt;
    }

    address public factoryManager;
    mapping(address => bool) public authorizedStaff;
    mapping(string => Batch) private batches;

    event BatchCreated(string indexed batchId, address indexed batchManager);
    event BatchStatusAdvanced(string indexed batchId, Status status, address indexed updatedBy);
    event StaffUpdated(address indexed staff, bool authorized);

    modifier onlyFactoryManager() {
        require(msg.sender == factoryManager, "Chi quan ly nha may duoc thao tac");
        _;
    }

    modifier onlyStaff() {
        require(authorizedStaff[msg.sender], "Vi chua duoc cap quyen Staff");
        _;
    }

    constructor() {
        factoryManager = msg.sender;
        authorizedStaff[msg.sender] = true;
        emit StaffUpdated(msg.sender, true);
    }

    function setStaff(address staff, bool allowed) external onlyFactoryManager {
        require(staff != address(0), "Dia chi khong hop le");
        authorizedStaff[staff] = allowed;
        emit StaffUpdated(staff, allowed);
    }

    function createBatch(string calldata batchId, address manager) external onlyFactoryManager {
        require(bytes(batchId).length > 0, "Ma lo khong duoc rong");
        require(manager != address(0), "Vi phu trach khong hop le");
        require(!batches[batchId].exists, "Ma lo da ton tai");
        batches[batchId] = Batch(true, manager, Status.Created, block.timestamp, block.timestamp);
        authorizedStaff[manager] = true;
        emit BatchCreated(batchId, manager);
        emit StaffUpdated(manager, true);
    }

    function advanceBatchStatus(string calldata batchId) external onlyStaff {
        Batch storage b = batches[batchId];
        require(b.exists, "Lo khong ton tai");
        require(b.batchManager == msg.sender || msg.sender == factoryManager, "Khong phu trach lo nay");
        require(b.status != Status.Completed, "Lo da hoan thanh");
        b.status = Status(uint8(b.status) + 1);
        b.updatedAt = block.timestamp;
        emit BatchStatusAdvanced(batchId, b.status, msg.sender);
    }

    function getBatchStatus(string calldata batchId) external view returns (Status) {
        require(batches[batchId].exists, "Lo khong ton tai");
        return batches[batchId].status;
    }

    function getBatchManager(string calldata batchId) external view returns (address) {
        require(batches[batchId].exists, "Lo khong ton tai");
        return batches[batchId].batchManager;
    }

    function getBatch(string calldata batchId) external view returns (bool, address, Status, uint256, uint256) {
        Batch memory b = batches[batchId];
        require(b.exists, "Lo khong ton tai");
        return (b.exists, b.batchManager, b.status, b.createdAt, b.updatedAt);
    }
}
