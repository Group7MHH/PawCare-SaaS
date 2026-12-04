/**
 * NOTE SỬA - ĐẶT LỊCH | NGÀY VÀ GIỜ
 * - Sửa title/sub và label ở hai Panel. availableDates.map tạo nút ngày; timeSlots.map tạo nút giờ. Đổi hình thức trong date-choices, date-choice, times-grid, time-choice.
 * - Đổi số cột giờ bằng grid-template-columns. Các nút disabled khi không khả dụng; giữ logic này. Quy tắc ngày/giờ nằm ở Booking.tsx và backend.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Clock3} from 'lucide-react';
import {Panel,Field} from '../UI';

export function BookingDateTime({availableDates,todayDate,day,setDay,time,setTime,timeSlots,blockedSlots,isFetching,hasAvailability,hasError}:{availableDates:{date:string;day:string;weekday:string}[];todayDate:string|undefined;day:string;setDay:(v:string)=>void;time:string;setTime:(v:string)=>void;timeSlots:string[];blockedSlots:Set<string>;isFetching:boolean;hasAvailability:boolean;hasError:boolean}){
 return (
  <><Panel title="3. Chọn ngày phù hợp" sub="Hoạt động thứ Hai–Bảy, 08:00–18:00"><div className="date-choices">{availableDates.map(d=><button type="button" aria-pressed={day===d.date} key={d.date} onClick={()=>{setDay(d.date);setTime('');}} className={`date-choice ${day===d.date?'selected':''}`}><span>{d.weekday}</span><strong>{d.day}</strong><small>{d.date.slice(5,7)}/{d.date.slice(0,4)}</small></button>)}</div><Field label="Hoặc chọn một ngày khác (trong 90 ngày)"><input type="date" min={todayDate} max={new Date(Date.now()+90*86400000).toISOString().slice(0,10)} value={day} onChange={e=>{setDay(e.target.value);setTime('');}}/></Field></Panel><Panel title="4. Chọn khung giờ" sub="Thời gian hiển thị theo múi giờ Việt Nam"><div className="times-grid">{timeSlots.map(t=><button type="button" aria-pressed={time===t} disabled={!day||blockedSlots.has(t)||isFetching||!hasAvailability||hasError} key={t} className={`time-choice ${time===t?'selected':''}`} onClick={()=>setTime(t)}><Clock3 size={15}/>{t}</button>)}</div>{!day&&<p className="form-hint">Vui lòng chọn ngày để xem giờ khả dụng.</p>}{isFetching&&<p className="form-hint">Đang kiểm tra giờ trống của nhân viên...</p>}{hasError&&<p className="form-hint">Không thể kiểm tra giờ trống. Vui lòng thử lại trước khi tiếp tục.</p>}{day&&!timeSlots.length&&<p className="form-hint">Ngày này không còn khung giờ. Hãy chọn ngày khác.</p>}</Panel></>
 );
}
