/**
 * NOTE SỬA - CUSTOMER | CHÂN TRANG DỊCH VỤ
 * - Sửa strong/small và chữ Link trong footer; chuyển nguyên div để đổi thứ tự. CSS: pc-service-footer. Giờ mở cửa hiển thị phải khớp quy tắc đặt lịch backend.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Link} from 'react-router-dom';
import {CalendarCheck,Clock3,ShieldCheck} from 'lucide-react';

export function CustomerServicesFooter(){
 return (
  <footer className="pc-service-footer">
   <div><Clock3 size={21}/><span><strong>Khung giờ đặt lịch</strong><small>Thứ Hai–Thứ Bảy, 08:00–18:00</small></span></div>
   <div><ShieldCheck size={21}/><span><strong>Xác nhận minh bạch</strong><small>Theo dõi trạng thái lịch hẹn trong tài khoản</small></span></div>
   <Link to="/book">Đặt lịch ngay <CalendarCheck size={17}/></Link>
  </footer>
 );
}
