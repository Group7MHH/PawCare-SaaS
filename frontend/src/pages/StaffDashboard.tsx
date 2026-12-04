/**
 * NOTE SỬA - STAFF | BỐ CỤC CÔNG VIỆC
 * - Đổi tiêu đề, ô số liệu, danh sách công việc, lịch hôm nay và ghi chú: mở StaffDashboardHeader, StaffWorkStats, StaffAssignedAppointments, StaffSchedule, StaffWorkNote trong components/dashboard.
 * - Muốn đưa lịch hôm nay sang trái: đổi thứ tự hai component bên trong nb-staff-workspace; nếu cần đổi độ rộng, tìm selector nb-staff-workspace trong notebook.css.
 * - Đổi số lịch xem nhanh: tìm slice(0,5) của shown và slice(0,4) của schedule. Không đổi bộ lọc hay quyền nhân viên chỉ để sửa giao diện.
 * Tra cứu toàn dự án: docs/CODE_MAP.md.
 */
import {useQuery} from '@tanstack/react-query';
import {api,type Appointment} from '../lib/api';
import {Loading,ErrorNotice} from '../components/UI';
import {StaffDashboardHeader} from '../components/dashboard/StaffDashboardHeader';
import {StaffWorkStats} from '../components/dashboard/StaffWorkStats';
import {StaffAssignedAppointments} from '../components/dashboard/StaffAssignedAppointments';
import {StaffSchedule} from '../components/dashboard/StaffSchedule';
import {StaffWorkNote} from '../components/dashboard/StaffWorkNote';

function sameLocalDay(iso:string){const fmt=(v:Date)=>v.toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});return fmt(new Date(iso))===fmt(new Date());}

export function StaffDashboard(){
 const q=useQuery({queryKey:['staff-work'],queryFn:async()=>{
  const items:Appointment[]=[];
  // Fetch ALL active assigned bookings, not the newest 50 including completed bookings.
  // Page through the server result so old pending work cannot disappear.
  for(let page=1;page<=100;page++){
   const result=await api<{items:Appointment[];total:number}>(`/appointments?active_work=true&sort=starts_at_asc&limit=100&page=${page}`);
   items.push(...result.items);
   if(items.length>=result.total||result.items.length===0)return {items,total:result.total};
  }
  throw new Error('Quá nhiều lịch được phân công; không thể tải đủ lịch làm việc.');
 },refetchInterval:5000,refetchOnWindowFocus:'always',staleTime:0});
 if(q.isLoading)return <Loading/>;
 if(q.error||!q.data)return <ErrorNotice message="Không thể tải lịch được phân công"/>;
 const items=q.data.items;
 const active=items.filter(x=>['pending','confirmed','in_progress'].includes(x.status));
 const pending=items.filter(x=>x.status==='pending');
 const inProgress=items.filter(x=>x.status==='in_progress').length;
 const upcoming=active.filter(x=>x.status==='confirmed'&&new Date(x.starts_at).getTime()>=Date.now()).sort((a,b)=>a.starts_at.localeCompare(b.starts_at));
 const today=active.filter(x=>sameLocalDay(x.starts_at)).sort((a,b)=>a.starts_at.localeCompare(b.starts_at));
 const schedule=today.length?today:upcoming.slice(0,4);
 const shown=[...active].sort((a,b)=>{
  // In-progress tasks and overdue bookings must not disappear from Staff's work list.
  const priority=(x:Appointment)=>x.status==='in_progress'?0:
    new Date(x.starts_at).getTime()<Date.now()?1:2;
  return priority(a)-priority(b)||a.starts_at.localeCompare(b.starts_at);
 }).slice(0,5);
 return <div className="nb-dashboard nb-staff-dashboard">
  {/* NOTE SỬA [01] Tiêu đề Staff. */}
  <StaffDashboardHeader/>
  {/* NOTE SỬA [02] Các ô thống kê: đổi thứ tự bên trong StaffWorkStats. */}
  <StaffWorkStats pendingCount={pending.length} inProgress={inProgress} upcomingCount={upcoming.length}/>
  {/* NOTE SỬA [03] Hai cột công việc: chuyển nguyên component, giữ props. */}
  <div className="nb-staff-workspace">
   <StaffAssignedAppointments shown={shown}/>
   <StaffSchedule today={today} schedule={schedule}/>
  </div>
  {/* NOTE SỬA [04] Ghi chú cuối trang. */}
  <StaffWorkNote/>
 </div>;
}
