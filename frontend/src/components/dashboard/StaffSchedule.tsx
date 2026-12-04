import {Link} from 'react-router-dom';
import type {Appointment} from '../../lib/api';
import {ArrowUpRight,CalendarCheck2,Clock3} from 'lucide-react';

const dayLabel=(iso:string)=>new Date(iso).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});
const timeLabel=(iso:string)=>new Date(iso).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});


export function StaffSchedule({today,schedule}:{today:Appointment[];schedule:Appointment[]}){
 return (
  <aside className="nb-staff-schedule nb-enter"><div className="nb-staff-schedule-head"><span className="nb-section-kicker">02 / THỜI GIAN</span><h2>{today.length?'Lịch làm việc hôm nay':'Lịch sắp tới'}</h2><p>{new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Ho_Chi_Minh'})}</p></div><div className="nb-staff-timeline">{!schedule.length?<div className="nb-schedule-empty"><CalendarCheck2 size={35}/><strong>Chưa có lịch cần xử lý</strong><span>Admin sẽ phân công công việc phù hợp cho bạn.</span></div>:schedule.map((a,index)=><Link className="nb-schedule-slot" key={a.id} to={`/staff/appointments?appointment=${a.id}`}><div className="nb-slot-time"><strong>{timeLabel(a.starts_at)}</strong><small>{dayLabel(a.starts_at)}</small></div><span className={`nb-slot-point ${index===0?'first':''}`}/><div className="nb-slot-detail"><strong>{a.pet_name}</strong><span>{a.service_name}</span><small>{a.status==='in_progress'?'Đang chăm sóc':a.status==='pending'?'Chờ bạn tiếp nhận':'Đã xác nhận'}</small></div><ArrowUpRight size={15}/></Link>)}</div><div className="nb-schedule-foot"><Clock3 size={16}/> Mỗi lịch một bước chăm sóc trọn vẹn.</div></aside>
 );
}
