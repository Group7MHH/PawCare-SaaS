/**
 * NOTE SỬA - ĐẶT LỊCH | XÁC NHẬN VÀ PHƯƠNG THỨC THANH TOÁN
 * - Sửa nhãn trong confirm-list, ghi chú ở textarea, hai lựa chọn thanh toán trong pc-checkout-methods. Thay thứ tự các dòng bằng chuyển div chứa span/strong.
 * - Giữ giá trị paymentMethod và điều kiện bankEnabled. Muốn đưa Panel thanh toán lên trước phần kiểm tra, chuyển nguyên Panel; CSS của các khối tìm theo className.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Banknote,Landmark,ShieldCheck} from 'lucide-react';
import {money,type Pet,type Service} from '../../lib/api';
import {Panel,Field} from '../UI';

export function BookingConfirmation({pet,selected,day,time,remaining,totalPrice,notes,setNotes,paymentMethod,setPaymentMethod,bankEnabled}:{pet:Pet|undefined;selected:Service[];day:string;time:string;remaining:number;totalPrice:number;notes:string;setNotes:(v:string)=>void;paymentMethod:'cash'|'bank_transfer';setPaymentMethod:(v:'cash'|'bank_transfer')=>void;bankEnabled:boolean}){
 return (
  <><Panel title="Kiểm tra thông tin đặt lịch" sub="Vui lòng xác nhận trước khi hoàn tất"><div className="confirm-list"><div><span>Thú cưng</span><strong>{pet?.name}</strong></div><div><span>Dịch vụ</span><strong>{selected.map(s=>s.name).join(', ')||'—'}</strong></div><div><span>Ngày & giờ</span><strong>{day.split('-').reverse().join('/')} lúc {time}</strong></div><div><span>Nhân viên</span><strong>{'Chờ Admin phân công'}</strong></div><div><span>Thời lượng</span><strong>{remaining} phút</strong></div><div><span>Giá dịch vụ</span><strong className="confirm-price">{money(totalPrice)}</strong></div></div><div className="form-stack"><Field label="Ghi chú cho nhân viên (tùy chọn)"><textarea maxLength={1000} rows={4} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Những điều PawCare cần lưu ý khi chăm sóc bé..."/></Field></div></Panel><Panel title="Phương thức thanh toán" sub="Chọn cách thanh toán cho lịch hẹn; không bắt buộc trả trước."><div className="pc-checkout-methods"><button type="button" aria-pressed={paymentMethod==='cash'} onClick={()=>setPaymentMethod('cash')}><Banknote size={20}/><strong>Tại cửa hàng</strong><small>Admin xác nhận khi nhận tiền tại quầy</small></button><button type="button" aria-pressed={paymentMethod==='bank_transfer'} disabled={!bankEnabled} title={!bankEnabled?'Cửa hàng chưa cấu hình tài khoản ngân hàng':undefined} onClick={()=>setPaymentMethod('bank_transfer')}><Landmark size={20}/><strong>Chuyển khoản</strong><small>Khách báo đã chuyển, Admin xác nhận demo</small></button></div><p className="form-hint">Sau khi đặt lịch, mở Lịch hẹn của tôi để xem mã thanh toán và hướng dẫn. Không có thu tiền tự động.</p></Panel><div className="notice-soft"><ShieldCheck size={19}/> Lịch được ghi nhận. Admin sẽ phân công nhân viên, sau đó nhân viên xác nhận tiếp nhận.</div></>
 );
}
