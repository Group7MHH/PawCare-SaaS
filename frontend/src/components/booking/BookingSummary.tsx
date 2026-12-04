/**
 * NOTE SỬA - ĐẶT LỊCH | TÓM TẮT BÊN CẠNH
 * - Sửa title của Panel, các nhãn và thứ tự trong summary-list, tổng tiền trong summary-total. Nội dung dữ liệu lấy từ props của Booking.tsx.
 * - CSS: booking-aside, summary-pet, summary-list, summary-total, booking-help. Muốn đưa khung sang trái hoặc xuống dưới, sửa bố cục ở Booking.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {ShieldCheck} from 'lucide-react';
import {money,type Pet,type Service} from '../../lib/api';
import {PetAvatar} from '../PetAvatar';
import {Panel} from '../UI';

export function BookingSummary({pet,selected,day,time,duration,totalPrice,paymentMethod}:{pet:Pet|undefined;selected:Service[];day:string;time:string;duration:number;totalPrice:number;paymentMethod:'cash'|'bank_transfer'}){
 return (
  <aside className="booking-aside"><Panel title="Tóm tắt đặt lịch"><div className="summary-pet"><span className="summary-pet-icon"><PetAvatar species={pet?.species} size={24}/></span><div><small>THÚ CƯNG</small><strong>{pet?.name||'Chưa chọn thú cưng'}</strong><span>{pet?.breed||'Người bạn nhỏ của bạn'}</span></div></div><div className="summary-list"><div><span>Dịch vụ</span><strong>{selected.map(s=>s.name).join(', ')||'—'}</strong></div><div><span>Ngày</span><strong>{day?day.split('-').reverse().join('/'):'—'}</strong></div><div><span>Giờ bắt đầu</span><strong>{time||'—'}</strong></div><div><span>Thời lượng</span><strong>{selected.length?`${duration} phút`:'—'}</strong></div><div><span>Nhân viên</span><strong>{'Admin phân công'}</strong></div></div><div className="summary-total"><span>Tạm tính</span><strong>{money(totalPrice)}</strong></div><p className="form-hint">Thanh toán: {paymentMethod==='cash'?'Tại cửa hàng':'Chuyển khoản chờ đối soát'}. Giá được chốt khi tạo lịch.</p></Panel><div className="booking-help"><ShieldCheck size={20}/><div><strong>Yên tâm khi đặt lịch</strong><span>Thông tin được bảo mật. Bạn có thể theo dõi hoặc hủy lịch trong mục Lịch hẹn của tôi.</span></div></div></aside>
 );
}
