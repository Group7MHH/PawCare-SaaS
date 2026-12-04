/**
 * NOTE SỬA - CUSTOMER | 4 Ô THỐNG KÊ THANH TOÁN
 * - Sửa nhãn nhỏ và mô tả ở từng pc-wallet-stat. Đổi thứ tự bằng chuyển nguyên div; giữ biểu thức summary và định dạng money.
 * - CSS: pc-wallet-stats, pc-wallet-stat trong customer-payments.css. Dữ liệu lấy từ API, không sửa số trực tiếp.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {CheckCircle2,Clock3,ReceiptText,WalletCards} from 'lucide-react';
import {money} from '../../lib/api';

type PaymentSummary={
 total:number;unpaid:number;awaiting_payment:number;pending_review:number;paid:number;
 refund_required:number;refunded:number;paid_amount:string;
};


export function PaymentStatistics({summary}:{summary:PaymentSummary|undefined}){
 return (
  <section className="pc-wallet-stats" aria-label="Thống kê giao dịch">
   <div className="pc-wallet-stat"><span className="pc-wallet-stat-index">01 / GIAO DỊCH</span><strong>{summary?.total??'—'}</strong><small>Tổng số giao dịch</small><ReceiptText size={22} aria-hidden="true"/></div>
   <div className="pc-wallet-stat"><span className="pc-wallet-stat-index">02 / CHỜ THANH TOÁN</span><strong>{summary?(summary.unpaid+summary.awaiting_payment):'—'}</strong><small>Tiền mặt chưa thu và chuyển khoản chưa thực hiện</small><WalletCards size={22} aria-hidden="true"/></div>
   <div className="pc-wallet-stat"><span className="pc-wallet-stat-index">03 / ĐANG ĐỐI SOÁT</span><strong>{summary?.pending_review??'—'}</strong><small>Admin đang kiểm tra</small><Clock3 size={22} aria-hidden="true"/></div>
   <div className="pc-wallet-stat pc-wallet-stat--paid"><span className="pc-wallet-stat-index">04 / ĐÃ XÁC NHẬN</span><strong>{summary?money(Number(summary.paid_amount)):'—'}</strong><small>{summary?.paid??0} giao dịch đã thanh toán</small><CheckCircle2 size={22} aria-hidden="true"/></div>
  </section>
 );
}
