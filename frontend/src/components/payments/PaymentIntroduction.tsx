/**
 * NOTE SỬA - CUSTOMER | BANNER THANH TOÁN
 * - Sửa h2, p, span; phần minh họa ở pc-wallet-ledger. CSS: pc-wallet-intro, pc-wallet-intro-copy, pc-wallet-ledger trong customer-payments.css.
 * - Đổi vị trí banner: pages/CustomerPayments.tsx. Giữ thông tin minh bạch về thanh toán.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {CheckCircle2,ReceiptText,ShieldCheck} from 'lucide-react';

export function PaymentIntroduction(){
 return (
  <section className="pc-wallet-intro" aria-label="Tổng quan thanh toán">
   <div className="pc-wallet-intro-copy">
    <span className="pc-wallet-index">PAWCARE / PAYMENT JOURNAL</span>
    <h2>Mọi khoản chăm sóc, rõ ràng từng bước.</h2>
    <p>Tiền mặt được ghi nhận sau khi thu tại quầy; xác nhận chuyển khoản chỉ là mô phỏng trong PawCare. Không cung cấp mật khẩu hay mã OTP ngân hàng.</p>
    <span className="pc-wallet-trust"><ShieldCheck size={16}/> Theo dõi thanh toán thủ công và demo</span>
   </div>
   <div className="pc-wallet-ledger" aria-hidden="true">
    <span className="pc-wallet-ledger-tape"/>
    <div className="pc-wallet-ledger-sheet">
     <span className="pc-wallet-ledger-top">CARE / LEDGER <b>01</b></span>
     <span className="pc-wallet-ledger-stamp"><ReceiptText size={35} strokeWidth={1.4}/></span>
     <i/><i/><i/>
     <span className="pc-wallet-ledger-bottom"><CheckCircle2 size={16}/> DEMO LEDGER</span>
    </div>
   </div>
  </section>
 );
}
