/**
 * NOTE SỬA - CUSTOMER | HỘP CHI TIẾT LỊCH HẸN
 * - Sửa title của Modal, nhãn trong summary-list, ghi chú và kết quả chăm sóc. Chuyển cả div span/strong để đổi thứ tự thông tin. PaymentPanel là khu thanh toán.
 * - Đổi vị trí hai cột: pc-my-detail-grid trong my-appointments.css; đổi rộng modal: pc-my-appointment-dialog. Giữ điều kiện canCancel và callback onCancel/onClose.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PetAvatar} from '../PetAvatar';
import {PaymentPanel} from '../PaymentPanel';
import {dateTime,money,type Appointment} from '../../lib/api';
import {Badge,Modal} from '../UI';

const canCancel=(a:Appointment)=>['pending','confirmed'].includes(a.status)&&(!a.payment_status||['unpaid','awaiting_payment','void'].includes(a.payment_status));

export function CustomerAppointmentDetails({selected,onClose,onCancel,isPending}:{selected:Appointment;onClose:()=>void;onCancel:(id:number)=>void;isPending:boolean}){
 return (
  <Modal title={`Chi tiết lịch hẹn #${String(selected.id).padStart(4,'0')}`} wide className="pc-my-appointment-dialog" onClose={onClose}>
<div className="pc-my-detail-scroll"><div className="pc-my-detail-grid"><section className="pc-my-detail-info" aria-label="Thông tin lịch hẹn"><div className="pc-detail-status"><Badge status={selected.status}/><strong>#{String(selected.id).padStart(4,'0')}</strong></div>
<div className="pc-detail-pet"><span className="pc-detail-pet-icon"><PetAvatar species={selected.pet_species} size={24}/></span><div><strong>{selected.pet_name}</strong><small>{selected.service_name}</small></div></div>
<div className="summary-list"><div><span>Khách hàng</span><strong>{selected.customer_name}</strong></div><div><span>Thời gian</span><strong>{dateTime(selected.starts_at)}</strong></div><div><span>Nhân viên</span><strong>{selected.staff_name||'Chờ Admin phân công'}</strong></div><div><span>Thời lượng</span><strong>{selected.duration_minutes_snapshot ?? selected.duration_minutes ?? Math.round((new Date(selected.ends_at).getTime()-new Date(selected.starts_at).getTime())/60000)} phút</strong></div></div>
{selected.notes&&<div className="pc-detail-note"><strong>Lưu ý khi đặt lịch</strong><p>{selected.notes}</p></div>}
{selected.care_result&&<div className="pc-detail-note"><strong>Kết quả chăm sóc</strong><p>{selected.care_result}</p></div>}
<div className="pc-detail-total"><span>Chi phí dịch vụ</span><strong>{money(selected.price_snapshot)}</strong></div></section><section className="pc-my-detail-payment" aria-label="Thông tin thanh toán"><PaymentPanel key={selected.id} appointmentId={selected.id}/></section></div></div>
<div className="pc-my-detail-footer">{canCancel(selected)&&<button type="button" className="button button-outline-danger" disabled={isPending} onClick={()=>{if(confirm('Bạn chắc chắn muốn hủy lịch hẹn?'))onCancel(selected.id);}}>Hủy lịch hẹn</button>}<button type="button" className="button button-secondary" onClick={onClose}>Đóng</button></div>
</Modal>
 );
}
