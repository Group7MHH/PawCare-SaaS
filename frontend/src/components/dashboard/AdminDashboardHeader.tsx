/**
 * NOTE SỬA - ADMIN | TIÊU ĐỀ TRANG TỔNG QUAN
 * - Sửa chữ nhỏ: span nb-overline. Sửa tiêu đề lớn: h1; phần trong em có màu nhấn. Sửa câu mô tả: p. Sửa chữ nút: Link quản lý lịch hẹn; to là đường dẫn.
 * - Màu, font-size, khoảng cách: notebook.css, selector .nb-admin-intro h1 và .nb-admin-intro h1 em. Hình trang trí: AdminLedger trong BrandArtwork.tsx.
 * - Muốn đổi vị trí nút: giữ nguyên cả Link và thuộc tính to; chuyển trong header, kết hợp flex order/justify-content của .nb-admin-intro. Đổi vị trí toàn khối: pages/AdminDashboard.tsx.
 * Tra cứu toàn dự án: docs/CODE_MAP.md.
 */
import {Link} from 'react-router-dom';
import {ArrowUpRight,CalendarDays} from 'lucide-react';
import {AdminLedger} from '../BrandArtwork';

// Admin overview: edit the heading, subtitle and appointment button here.
export function AdminDashboardHeader(){
 return (
  <header className="nb-admin-intro nb-enter">
   <div>
    {/* NOTE SỬA [01] Dòng chữ nhỏ trên tiêu đề. */}
    <span className="nb-overline"><span className="nb-overline-dot"/> PHÒNG ĐIỀU HÀNH · PAWCARE</span>
    {/* NOTE SỬA [02] Tiêu đề lớn; chữ trong em nhận màu nhấn. */}
    <h1>Toàn cảnh <em>vận hành</em></h1>
    {/* NOTE SỬA [03] Mô tả dưới tiêu đề. */}
    <p>Số liệu thực tế, công việc rõ ràng và mọi quyết định trong tầm tay.</p>
   </div>
   {/* NOTE SỬA [04] Hình minh họa; sửa CSS để đổi kích thước/vị trí. */}
   <div className="nb-admin-intro-art" aria-hidden="true"><AdminLedger/></div>
   {/* NOTE SỬA [05] Nút điều hướng; giữ to nếu chỉ đổi chữ. */}
   <Link className="nb-action-primary" to="/admin/appointments"><CalendarDays size={18}/> Quản lý lịch hẹn <ArrowUpRight size={17}/></Link>
  </header>
 );
}
