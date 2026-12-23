# Production Batch Traceability DApp — Đề 02

## Cấu trúc
- `contracts/ProductionBatchTraceability.sol`: smart contract Solidity
- `scripts/deploy.js`: deploy và tự ghi địa chỉ + ABI vào `frontend/contract-info.json`
- `test/`: kiểm thử các quy tắc nghiệp vụ
- `frontend/`: giao diện web MetaMask

## Yêu cầu
Node.js LTS, VS Code, MetaMask.

## Chạy lần đầu (Windows PowerShell)
Mở PowerShell tại thư mục dự án:
```powershell
npm install
```

Mở Terminal 1 và giữ chạy:
```powershell
npm run node
```

Mở Terminal 2 trong cùng thư mục:
```powershell
npm run compile
npm test
npm run deploy
```

Mở Terminal 3:
```powershell
npm run frontend
```
Sau đó truy cập địa chỉ Vite hiển thị (thường là `http://127.0.0.1:5173`).

## Cấu hình MetaMask
1. Add network: Hardhat Local
2. RPC URL: `http://127.0.0.1:8545`
3. Chain ID: `31337`
4. Currency: `ETH`
5. Import một private key tài khoản TEST được Hardhat in ra ở Terminal 1. Không dùng ví hoặc private key có tài sản thật.
6. Kết nối DApp, chọn account đầu tiên làm Factory Manager. Manager tạo lô và cấp quyền Staff.

## Luồng demo
1. Manager kết nối ví.
2. Nhập mã lô và địa chỉ Staff, bấm tạo.
3. Staff import ví được giao, kết nối và cập nhật 2 lần.
4. Tra cứu mã lô, xác nhận Completed.
5. Thử cập nhật lần 3 để chứng minh contract chặn.
6. Thử tạo mã trùng / ví không được cấp quyền để chụp minh chứng lỗi.

Nếu Hardhat báo `EADDRINUSE` ở cổng 8545, một node đã chạy. Giữ node đang chạy và không mở thêm node thứ hai.
