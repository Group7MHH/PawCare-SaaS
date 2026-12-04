/**
 * NOTE SỬA - ADMIN | LỊCH ĐÃ HOÀN THÀNH
 * - Sửa tiêu đề section, các thông tin mỗi lịch trong recentCompleted.map. Muốn đổi thứ tự các trường trong thẻ, chuyển cả phần tử hiển thị.
 * - CSS: nb-admin-completed, nb-completed-grid trong notebook.css. Thứ tự toàn khối: pages/AdminDashboard.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {CheckCircle2,TrendingUp} from 'lucide-react';
import {money,dateTime,type Stats} from '../../lib/api';
import {Empty} from '../UI';

export function AdminCompletedAppointments({recentCompleted}:{recentCompleted:NonNullable<Stats['recent_completed']>}){
 return (
  <section className="nb-paper-panel nb-admin-completed nb-enter"><div className="nb-section-heading"><div><span className="nb-section-kicker">05 / ĐÃ HOÀN THÀNH</span><h2>Các lịch vừa hoàn thành</h2><p>Ghi nhận theo ngày Staff hoàn thành dịch vụ, không phải ngày đặt lịch.</p></div><span className="nb-verified"><TrendingUp size={16}/> DỮ LIỆU THỰC</span></div>{recentCompleted.length===0?<Empty title="Chưa có lịch hoàn thành"/>:<div className="nb-completed-grid">{recentCompleted.slice(0,6).map(a=><article className="nb-completed-card" key={a.id}><div><span className="nb-completed-check"><CheckCircle2 size={17}/></span><span><strong>{a.pet_name}</strong><small>{a.service_name}</small></span></div><div><span>{a.customer_name} · {dateTime(a.completed_at)}</span><strong>{money(a.price_snapshot)} · {a.payment_status==='paid'?'Đã thanh toán':'Chưa xác nhận thanh toán'}</strong></div></article>)}</div>}</section>
 );
}
