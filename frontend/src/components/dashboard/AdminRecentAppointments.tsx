import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {dateTime,type Stats} from '../../lib/api';
import {Badge,Empty} from '../UI';

export function AdminRecentAppointments({recent}:{recent:Stats['recent']}){
 return (
  <section className="nb-paper-panel nb-admin-recent nb-enter"><div className="nb-section-heading"><div><span className="nb-section-kicker">02 / DÒNG CÔNG VIỆC</span><h2>Lịch hẹn gần đây</h2><p>Các lượt đặt được đồng bộ từ hệ thống.</p></div><Link className="nb-section-link" to="/admin/appointments">Xem tất cả <ArrowUpRight size={16}/></Link></div>{!recent.length?<Empty title="Chưa có lịch hẹn" description="Khi khách hàng đặt lịch, thông tin sẽ xuất hiện ở đây."/>:<div className="nb-admin-appointment-list">{recent.slice(0,6).map((a,index)=><div className="nb-admin-appointment" key={a.id} style={{animationDelay:`${index*55}ms`}}><span className="nb-admin-appointment-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div className="nb-admin-appointment-main"><strong>{a.pet_name} <span>· {a.service_name}</span></strong><small>{a.customer_name} · {dateTime(a.starts_at)}</small></div><Badge status={a.status}/></div>)}</div>}</section>
 );
}
