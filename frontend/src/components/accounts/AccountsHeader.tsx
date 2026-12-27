/**
 * NOTE SỬA - ADMIN | TIÊU ĐỀ QUẢN LÝ TÀI KHOẢN
 * - Sửa eyebrow/title/description trong PageTitle. Bảng, bộ lọc, hộp quản lý tài khoản nằm ở pages/Accounts.tsx. Không thay quyền quản trị chỉ để đổi chữ.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function AccountsHeader(){
 return (
  <PageTitle eyebrow="QUẢN TRỊ TÀI KHOẢN" title="Quản lý tài khoản" description="Xem tài khoản trong cửa hàng. Admin có thể cấp hoặc thu hồi quyền Staff, hoặc xóa tài khoản theo quy trình xác nhận."/>
 );
}
