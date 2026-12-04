/**
 * NOTE SỬA - STAFF | DANH SÁCH LỊCH ADMIN GIAO
 * - Sửa h2, p, chữ nút Link ở đầu/cuối section. Từng công việc nằm trong shown.map; đổi vị trí giờ, tên, trạng thái bằng cách di chuyển phần tử trong article.
 * - CSS: nb-staff-inbox, nb-staff-task, nb-task-details và pc-staff-pay-tag. Thay số lịch ở shown trong StaffDashboard.tsx; giữ đường dẫn có appointment id.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {Link} from 'react-router-dom';
import type {Appointment} from '../../lib/api';
import {ArrowRight,ArrowUpRight,CalendarCheck2,ChevronRight} from 'lucide-react';
import {Badge,Empty} from '../UI';

const dayLabel=(iso:string)=>new Date(iso).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});
const timeLabel=(iso:string)=>new Date(iso).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});


export function StaffAssignedAppointments({shown}:{shown:Appointment[]}){
 return (
  <section className="nb-paper-panel nb-staff-inbox nb-enter"><div className="nb-section-heading"><div><span className="nb-section-kicker">01 / CÔNG VIỆC</span><h2>Lịch Admin đã giao</h2><p>Nhấn vào lịch được giao để tiếp nhận hoặc cập nhật tiến độ chăm sóc.</p></div><Link className="nb-section-link" to="/staff/appointments">Tất cả <ArrowUpRight size={16}/></Link></div>
    {!shown.length?<Empty title="Chưa có lịch cần xử lý" description="Các lịch do Admin phân công sẽ xuất hiện tại đây."/>:<div className="nb-staff-queue" aria-live="polite">{shown.map((a,index)=><article className="nb-staff-task" key={a.id} style={{animationDelay:`${index*55}ms`}}><span className="nb-task-date"><strong>{timeLabel(a.starts_at)}</strong><small>{dayLabel(a.starts_at)}</small></span><div className="nb-task-details"><span className="nb-task-eyebrow">LỊCH #{String(a.id).padStart(4,'0')} <span className="nb-task-dot"/> {a.pet_name}</span><h3>{a.service_name}</h3><span className={`pc-staff-pay-tag pc-staff-pay-tag--${a.payment_status||'unpaid'}`}>{a.payment_status==='paid'?'Đã thanh toán':a.payment_status==='awaiting_payment'?'Chờ thanh toán':a.payment_status==='pending_review'?'Chờ Admin xác nhận':a.payment_status==='refunded'?'Đã hoàn tiền':a.payment_status==='refund_required'?'Cần hoàn tiền':'Chưa thanh toán'}</span><p>{a.customer_name} · {a.duration_minutes_snapshot??a.duration_minutes??Math.max(0,Math.round((new Date(a.ends_at).getTime()-new Date(a.starts_at).getTime())/60000))} phút</p></div><div className="nb-task-action"><Badge status={a.status}/><Link to={`/staff/appointments?appointment=${a.id}`} aria-label={`Xem lịch ${a.service_name}`} className="nb-task-arrow"><ChevronRight size={19}/></Link></div></article>)}</div>}
    <div className="nb-queue-foot"><span><CalendarCheck2 size={16}/> Staff chỉ tiếp nhận lịch do Admin chỉ định.</span><Link to="/staff/appointments">Xem toàn bộ <ArrowRight size={15}/></Link></div>
   </section>
 );
}
