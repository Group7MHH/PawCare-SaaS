import {PawPrint,CalendarCheck2,ClipboardList,Stethoscope} from 'lucide-react';

export function AuthIntroduction(){
 return (
  <section className="au-story" aria-label="Giới thiệu PawCare">
   <div className="au-logo"><span className="sb-mark"><PawPrint size={21} fill="currentColor"/></span>PawCare</div>
   <div>
    <h1>Sổ khám của bé, <em>luôn trong tầm tay.</em></h1>
    <p className="lead">Lưu hồ sơ thú cưng, theo dõi hành trình chăm sóc và đặt lịch với cửa hàng chỉ trong vài bước.</p>
    <div className="au-book">
     <div><ClipboardList size={20}/><span>Hồ sơ từng bé được ghi chép rõ ràng</span></div>
     <div><CalendarCheck2 size={20}/><span>Đặt lịch nhiều dịch vụ trong một lần</span></div>
     <div><Stethoscope size={20}/><span>Nhân viên cập nhật kết quả chăm sóc</span></div>
    </div>
   </div>
   <small>© {new Date().getFullYear()} PawCare · Sổ khám thú cưng</small>
  </section>
 );
}
