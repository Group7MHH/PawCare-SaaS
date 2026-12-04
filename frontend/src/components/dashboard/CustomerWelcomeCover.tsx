/**
 * NOTE SỬA - CUSTOMER | BANNER TRANG CHỦ
 * - Sửa h2, em, p, chữ hai Link. Muốn đổi thứ tự hai nút, chuyển nguyên Link; to dẫn đến chức năng tương ứng.
 * - CSS: nb-customer-cover, nb-cover-copy, nb-cover-buttons, nb-cover-art trong notebook.css và customer-dashboard.css. Đổi vị trí toàn banner ở Overview.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,CalendarPlus,Scissors} from 'lucide-react';
import {CompanionCover,PawcareMark} from '../BrandArtwork';

export function CustomerWelcomeCover(){
 return (
  <section className="nb-customer-cover nb-enter" aria-label="Bắt đầu chăm sóc thú cưng">
   <div className="nb-cover-copy">
    <div className="nb-cover-label"><span className="nb-cover-label-mark"><PawcareMark size={18}/></span> PAWCARE <span className="nb-cover-line"/></div>
    <h2>Mỗi dấu chân,<em> một câu chuyện.</em></h2>
    <p>Chọn dịch vụ phù hợp và đặt lịch chăm sóc cho thú cưng chỉ với vài thao tác.</p>
    <div className="nb-cover-buttons">
     <Link to="/book" className="nb-action-primary"><CalendarPlus size={18}/> Đặt lịch chăm sóc <ArrowUpRight size={17}/></Link>
     <Link to="/services" className="nb-action-quiet"><Scissors size={17}/> Xem dịch vụ <ArrowRight size={17}/></Link>
    </div>
   </div>
   <div className="nb-cover-art nb-cover-illustration" aria-hidden="true"><CompanionCover/></div>
  </section>
 );
}
