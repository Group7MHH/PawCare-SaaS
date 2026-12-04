/**
 * NOTE SỬA - ADMIN | TIÊU ĐỀ KHÁCH HÀNG
 * - Sửa eyebrow/title/description tại PageTitle. Bảng và chi tiết khách hàng nằm ở pages/Customers.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function CustomersHeader(){
 return (
  <PageTitle eyebrow="DANH SÁCH KHÁCH HÀNG" title="Khách hàng & thú cưng" description="Quản lý hồ sơ khách hàng và những người bạn nhỏ."/>
 );
}
