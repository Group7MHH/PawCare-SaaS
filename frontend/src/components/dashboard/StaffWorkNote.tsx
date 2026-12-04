/**
 * NOTE SỬA - STAFF | GHI CHÚ CUỐI TRANG
 * - Sửa strong, p, chữ Link; giữ đường dẫn nếu chỉ đổi chữ. CSS: nb-staff-bottom-note trong notebook.css. Di chuyển toàn khối ở StaffDashboard.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {Link} from 'react-router-dom';
import {ArrowUpRight,HandHeart} from 'lucide-react';

export function StaffWorkNote(){
 return (
  <div className="nb-staff-bottom-note nb-enter"><div className="nb-note-mark"><HandHeart size={23}/></div><div><strong>Trách nhiệm bắt đầu từ một lần tiếp nhận.</strong><p>Admin phân công lịch, bạn tiếp nhận, cập nhật trạng thái và lưu kết quả chăm sóc tại trang Lịch được giao.</p></div><Link to="/staff/appointments">Quản lý lịch <ArrowUpRight size={17}/></Link></div>
 );
}
