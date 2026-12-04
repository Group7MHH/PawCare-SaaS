import {ArrowRight} from 'lucide-react';
import {type Staff} from '../../lib/api';

/** Pending has two phases: unassigned and assigned but not accepted. */
const steps=[
 {name:'Chờ phân công',actor:'Admin',task:'Chọn nhân viên phụ trách'},
 {name:'Chờ tiếp nhận',actor:'Staff',task:'Nhận hoặc từ chối lịch'},
 {name:'Đã xác nhận',actor:'Staff',task:'Chuẩn bị chăm sóc'},
 {name:'Đang thực hiện',actor:'Staff',task:'Ghi nhận kết quả'},
 {name:'Hoàn thành',actor:'Hệ thống',task:'Lưu lịch sử chăm sóc'}
] as const;
export function WorkflowGuide(){
 const labels=['Admin phân công','Staff tiếp nhận','Đã xác nhận','Đang thực hiện','Hoàn thành'];
 return <section className="pc-aw-guide" aria-labelledby="pc-aw-heading">
  <div className="pc-aw-guide-head"><h2 id="pc-aw-heading">Quy trình xử lý lịch hẹn</h2><span>5 bước · từ phân công đến hoàn thành</span></div>
  <ol className="pc-aw-steps">{steps.map((s,i)=><li key={s.name}>
   <span className="pc-aw-step-no">{i+1}</span><strong>{labels[i]}</strong>
   {i<steps.length-1&&<ArrowRight className="pc-aw-step-arrow" size={14} aria-hidden="true"/>}
  </li>)}</ol>
 </section>;
}
