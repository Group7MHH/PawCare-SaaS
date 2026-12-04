/**
 * NOTE SỬA - ADMIN/STAFF | TÓM TẮT CHI TIẾT LỊCH
 * - Sửa nhãn dt và nội dung dd trong dl, tiêu đề dịch vụ và cảnh báo. Di chuyển cả div chứa dt/dd để đổi thứ tự trường. CSS: pc-appt-detail-top, pc-appt-detail-facts, pc-appt-alert.
 * - Tab xử lý, hồ sơ, thanh toán nằm ở pages/AdminAppointments.tsx. Dữ liệu selected lấy từ lịch đang chọn.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {dateTime,money,type Appointment} from '../../lib/api';
import {AppointmentProgress} from './AppointmentProgress';

export function AppointmentDetailSummary({selected}:{selected:Appointment}){
 return (
  <div className="pc-appt-detail-top">
    <div className="pc-appt-detail-hero">
     <div className="pc-appt-detail-service"><span>DỊCH VỤ ĐÃ ĐẶT</span><h3>{selected.service_name}</h3><p>Thú cưng: <strong>{selected.pet_name}</strong></p></div>
     <AppointmentProgress appointment={selected}/>
    </div>
    <dl className="pc-appt-detail-facts">
     <div><dt>Khách hàng</dt><dd>{selected.customer_name}</dd></div>
     <div><dt>Ngày giờ hẹn</dt><dd>{dateTime(selected.starts_at)}</dd></div>
     <div><dt>Nhân viên</dt><dd>{selected.staff_name||'Chưa phân công'}</dd></div>
     <div><dt>Thành tiền</dt><dd>{money(selected.price_snapshot)}</dd></div>
    </dl>
    {selected.is_overdue&&<div className="pc-attention-note pc-appt-alert">Lịch đã quá giờ hẹn. Admin cần liên hệ khách và nhân viên để xử lý; hệ thống không tự hủy lịch.</div>}
    {selected.needs_admin_attention&&!selected.is_overdue&&<div className="pc-attention-note pc-appt-alert">{selected.assignment_note||'Cần Admin phân công nhân viên khác'}</div>}
   </div>
 );
}
