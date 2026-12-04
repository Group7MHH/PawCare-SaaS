/**
 * NOTE SỬA - STAFF | TIÊU ĐỀ TỔNG QUAN
 * - Sửa dòng chữ nhỏ trong span, tiêu đề h1 (em là chữ nhấn), mô tả p và nút Link. br là xuống dòng; bỏ hoặc chuyển br nếu cần.
 * - CSS: nb-staff-header, nb-staff-header h1 em, nb-staff-header-art trong notebook.css. Chuyển toàn khối tại pages/StaffDashboard.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {StaffCareDesk,PawcareMark} from '../BrandArtwork';

// Staff overview: edit the heading, introduction and work button here.
export function StaffDashboardHeader(){
 return (
  <header className="nb-staff-header nb-enter">
   <div className="nb-staff-header-copy">
    <span className="nb-overline"><span className="nb-overline-dot"/> SỔ TRỰC · HÔM NAY</span>
    <h1>Cùng nhau chăm sóc<br/><em>những người bạn nhỏ.</em></h1>
    <p>Admin phân công lịch; bạn tiếp nhận, chăm sóc và ghi kết quả cho thú cưng.</p>
    <Link className="nb-action-primary" to="/staff/appointments">Mở bàn công việc <ArrowUpRight size={18}/></Link>
   </div>
   <div className="nb-staff-header-art nb-care-illustration" aria-hidden="true">
    <StaffCareDesk/>
    <span className="nb-staff-art-label"><PawcareMark size={15}/> MADE WITH CARE</span>
   </div>
  </header>
 );
}
