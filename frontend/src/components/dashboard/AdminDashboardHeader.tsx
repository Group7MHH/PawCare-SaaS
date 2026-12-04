import {Link} from 'react-router-dom';
import {ArrowUpRight,CalendarDays} from 'lucide-react';
import {AdminLedger} from '../BrandArtwork';

// Admin overview: edit the heading, subtitle and appointment button here.
export function AdminDashboardHeader(){
 return (
  <header className="nb-admin-intro nb-enter">
   <div>
    <span className="nb-overline"><span className="nb-overline-dot"/> PHÒNG ĐIỀU HÀNH · PAWCARE</span>
    <h1>Toàn cảnh <em>vận hành.</em></h1>
    <p>Số liệu thực tế, công việc rõ ràng và mọi quyết định trong tầm tay.</p>
   </div>
   <div className="nb-admin-intro-art" aria-hidden="true"><AdminLedger/></div>
   <Link className="nb-action-primary" to="/admin/appointments"><CalendarDays size={18}/> Quản lý lịch hẹn <ArrowUpRight size={17}/></Link>
  </header>
 );
}
