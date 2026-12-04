import {useQuery} from '@tanstack/react-query';
import {Link} from 'react-router-dom';
import {ArrowRight,ClipboardList,Wallet} from 'lucide-react';
import {api,type Stats} from '../lib/api';
import {Loading,ErrorNotice} from '../components/UI';
import {AdminDashboardHeader} from '../components/dashboard/AdminDashboardHeader';
import {AdminRevenue} from '../components/dashboard/AdminRevenue';
import {AdminRecentAppointments} from '../components/dashboard/AdminRecentAppointments';
import {AdminCareProgress} from '../components/dashboard/AdminCareProgress';
import {AdminCompletedAppointments} from '../components/dashboard/AdminCompletedAppointments';

// Fetch real dashboard data here; presentation sections live in components/dashboard.
export function AdminDashboard(){
 const q=useQuery({queryKey:['dashboard'],queryFn:()=>api<Stats>('/dashboard'),refetchInterval:15000,refetchOnWindowFocus:'always',staleTime:0});
 const exceptions=useQuery({queryKey:['admin-overdue-appointments'],queryFn:()=>api<{total:number}>('/appointments?overdue=true&limit=1'),refetchInterval:30000});
 if(q.isLoading)return <Loading/>;
 if(q.error||!q.data)return <ErrorNotice message="Không thể tải thống kê từ hệ thống"/>;
 const {stats,recent,series,statuses,recent_completed:recentCompleted=[]}=q.data;
 const allStatuses=statuses?.reduce((a,x)=>a+x.value,0)||0;
 const confirmed=statuses?.filter(s=>['confirmed','completed','in_progress'].includes(s.status)).reduce((a,x)=>a+x.value,0)||0;
 const percent=allStatuses?Math.round(confirmed/allStatuses*100):0;
 return <div className="nb-dashboard nb-admin-dashboard">
  <AdminDashboardHeader/>
  {(exceptions.data?.total||0)>0&&<section className="nb-admin-alert nb-enter" role="status"><span className="nb-admin-alert-icon"><ClipboardList size={22}/></span><div><strong>{exceptions.data!.total} lịch quá hẹn chưa xử lý</strong><p>Các lịch chưa bắt đầu dù đã qua giờ hẹn. Hãy kiểm tra và xử lý.</p></div><Link to="/admin/appointments?overdue=true">Xem lịch quá hẹn <ArrowRight size={17}/></Link></section>}
  <div className="nb-admin-mosaic" style={{gridTemplateColumns:"minmax(0,1fr)"}}>
   <AdminRevenue stats={stats} series={series}/>
   
  </div>
  <div className="nb-admin-lower">
   <AdminRecentAppointments recent={recent}/>
   <div className="nb-admin-sidebar-panels">
    <AdminCareProgress percent={percent} confirmed={confirmed} allStatuses={allStatuses} statuses={statuses}/>
    
   </div>
  </div>
  <AdminCompletedAppointments recentCompleted={recentCompleted}/>
  <p className="nb-admin-provenance"><Wallet size={15}/> Số liệu lấy trực tiếp từ dữ liệu đặt lịch và hoàn thành của PawCare, không phải số liệu mẫu.</p>
 </div>;
}
