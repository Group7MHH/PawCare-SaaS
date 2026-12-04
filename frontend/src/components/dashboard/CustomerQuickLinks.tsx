import {Link} from 'react-router-dom';
import {ArrowUpRight,CalendarDays,CreditCard,PawPrint} from 'lucide-react';

const shortcuts=[
 {to:'/pets',title:'Hồ sơ thú cưng',description:'Xem và cập nhật thông tin của bé.',icon:PawPrint},
 {to:'/my-appointments',title:'Lịch hẹn của tôi',description:'Theo dõi trạng thái các lịch đã đặt.',icon:CalendarDays},
 {to:'/payments',title:'Thanh toán',description:'Kiểm tra và xử lý khoản thanh toán.',icon:CreditCard}
] as const;



export function CustomerQuickLinks(){
 return (
  <section className="pc-home-shortcuts nb-enter" aria-labelledby="pc-home-shortcuts-title">
   <div className="pc-home-shortcuts-heading">
    <div><h2 id="pc-home-shortcuts-title">Hôm nay, bạn muốn làm gì?</h2></div>
    
   </div>
   <nav className="pc-home-shortcuts-grid" aria-label="Các chức năng chăm sóc">
    {shortcuts.map(({to,title,description,icon:Icon})=>
     <Link key={to} to={to} className="pc-home-shortcut">
      <span className="pc-home-shortcut-icon"><Icon size={21} strokeWidth={1.8}/></span>
      <span className="pc-home-shortcut-content"><strong>{title}</strong><span>{description}</span></span>
      <ArrowUpRight className="pc-home-shortcut-arrow" size={18} aria-hidden="true"/>
     </Link>
    )}
   </nav>
  </section>
 );
}
