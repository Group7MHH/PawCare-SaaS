/**
 * NOTE SỬA - ADMIN | TIÊU ĐỀ CẤU HÌNH NGÂN HÀNG
 * - embedded chọn tiêu đề khi nhúng trong thông tin cá nhân hoặc tiêu đề trang riêng. Sửa đúng vế điều kiện; CSS pc-profile-bank-title và PageHero.
 * - Vị trí khối trong profile: pages/Profile.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function BankSettingsHeader({embedded}:{embedded:boolean}){
 return (
  <>{embedded?<header className="pc-profile-bank-title"><span className="pc-wallet-overline">THÔNG TIN CỬA HÀNG / THANH TOÁN</span><h2>Quản lý tài khoản ngân hàng</h2><p>Thay đổi tài khoản nhận tiền ngay trong Thông tin cá nhân của Admin.</p></header>:
  <PageTitle eyebrow="THANH TOÁN / QUẢN TRỊ" title="Tài khoản nhận chuyển khoản"
   description="Thay đổi tài khoản ngân hàng ngay trong PawCare. Chỉ Admin có quyền chỉnh sửa; thông tin mới được dùng cho các giao dịch chuyển khoản mới."/>}</>
 );
}
