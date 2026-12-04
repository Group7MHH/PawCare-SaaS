import {type Appointment,type Staff} from '../../lib/api';

function progressIndex(a:Appointment):number{
 if(a.status==='cancelled')return -1;
 if(a.status==='pending')return a.staff_id?1:0;
 if(a.status==='confirmed')return 2;
 if(a.status==='in_progress')return 3;
 return 4;
}
export function AppointmentProgress({appointment:a}:{appointment:Appointment}){
 const index=progressIndex(a);
 if(index<0)return <div className="pc-aw-state pc-aw-state-cancelled"><span className="pc-aw-state-title"><span className="pc-aw-dot"/><strong>Đã hủy</strong></span></div>;
 const name=['Chờ Admin phân công','Chờ Staff tiếp nhận','Đã xác nhận','Đang thực hiện','Hoàn thành'][index];
 const detail=a.needs_admin_attention?'Admin cần điều phối':
   index===0?'Admin cần phân công':
   index===4?'Đã hoàn thành chăm sóc':
   a.staff_name?'NV: '+a.staff_name:'Staff phụ trách';
 return <div className={'pc-aw-state pc-aw-state-'+index} aria-label={'Bước '+(index+1)+'/5: '+name}>
  <div className="pc-aw-state-title"><span className="pc-aw-dot"/><strong>{name}</strong><span className="pc-aw-step-count">{index+1}/5</span></div>
  <small>{detail}</small>
 </div>;
}
