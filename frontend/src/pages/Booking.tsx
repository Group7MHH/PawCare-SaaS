/**
 * NOTE SỬA - CUSTOMER | TRÌNH TỰ ĐẶT LỊCH
 * - Giao diện từng bước ở components/booking: BookingHeader, BookingSteps, BookingPetServices, BookingDateTime, BookingConfirmation, BookingSummary.
 * - Đổi chữ nút tiếp tục/quay lại/xác nhận: tìm booking-actions. Muốn đổi vị trí khung tóm tắt: di chuyển BookingSummary trong booking-grid; chỉnh grid-template-columns của booking-grid trong styles/pages/legacy CSS đang có hiệu lực.
 * - Các biến step, petId, serviceIds, day, time, paymentMethod lưu lựa chọn. Chuyển bước phải giữ điều kiện kiểm tra ngày, giờ, tổng thời lượng và phiên đăng nhập. Giờ mở cửa/giới hạn phải đồng bộ backend; không sửa riêng frontend để lách kiểm tra.
 * Tra cứu toàn dự án: docs/CODE_MAP.md.
 */
import {useEffect,useMemo,useState} from 'react';
import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query';
import {useNavigate,useSearchParams} from 'react-router-dom';
import {ArrowLeft,ArrowRight,CalendarCheck} from 'lucide-react';
import {toast} from 'react-hot-toast';
import {api,errorMessage,json,type Pet,type Service,type User} from '../lib/api';
import {useAuth} from '../lib/auth';
import {Loading,ErrorNotice} from '../components/UI';
import {BookingHeader} from '../components/booking/BookingHeader';
import {BookingSteps} from '../components/booking/BookingSteps';
import {BookingPetServices} from '../components/booking/BookingPetServices';
import {BookingDateTime} from '../components/booking/BookingDateTime';
import {BookingConfirmation} from '../components/booking/BookingConfirmation';
import {BookingSummary} from '../components/booking/BookingSummary';
import {type PaymentConfig} from '../components/PaymentPanel';
// NOTE SỬA [01] Danh sách ngày gợi ý; quy tắc đặt lịch còn được server kiểm tra.
function dates(days=8){const out:{date:string;day:string;weekday:string}[]=[];const vnDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());const [y,m,d]=vnDate.split('-').map(Number);for(let i=0;i<days+4;i++){const current=new Date(Date.UTC(y,m-1,d+i));if(current.getUTCDay()===0)continue;out.push({date:current.toISOString().slice(0,10),day:String(current.getUTCDate()).padStart(2,'0'),weekday:current.toLocaleDateString('vi-VN',{weekday:'short',timeZone:'UTC'})});if(out.length===days)break;}return out;}
// NOTE SỬA [02] Sinh khung giờ 30 phút; đồng bộ backend nếu đổi giờ hoạt động.
const allTimes=Array.from({length:20},(_,i)=>{const hour=8+Math.floor(i/2);return `${String(hour).padStart(2,'0')}:${i%2?'30':'00'}`;});
export function Booking(){const {user}=useAuth();const nav=useNavigate(),qc=useQueryClient();const [searchParams]=useSearchParams();const pets=useQuery({queryKey:['pets'],queryFn:()=>api<{items:Pet[]}>('/pets')});const paymentConfig=useQuery({queryKey:['payment-config'],queryFn:()=>api<PaymentConfig>('/payments/config')});const services=useQuery({queryKey:['services'],queryFn:()=>api<{items:Service[]}>('/services')});const [paymentMethod,setPaymentMethod]=useState<'cash'|'bank_transfer'>('cash');const [step,setStep]=useState(1),[petId,setPetId]=useState(''),[serviceIds,setServiceIds]=useState<number[]>(()=>Array.from(new Set((searchParams.get('service_ids')||'').split(',').map(Number).filter(id=>Number.isSafeInteger(id)&&id>0)))),[day,setDay]=useState(''),[time,setTime]=useState(''),[notes,setNotes]=useState('');const availableDates=useMemo(()=>dates(8),[]);useEffect(()=>{if(!services.data)return;const available=new Set(services.data.items.map(service=>service.id));setServiceIds(previous=>{const current=previous.filter(id=>available.has(id));return current.length===previous.length?previous:current;});},[services.data]);const availableServiceCount=services.data?.items.length??0;const selected=serviceIds.map(id=>services.data?.items.find(s=>s.id===id)).filter((s):s is Service=>!!s);const totalPrice=selected.reduce((total,s)=>total+Number(s.price),0);const duration=selected.reduce((total,s)=>total+s.duration_minutes,0);const pet=pets.data?.items.find(p=>String(p.id)===petId);const todayDate=availableDates[0]?.date;const availability=useQuery({queryKey:['availability',day,serviceIds.join(',')],enabled:!!day&&selected.length>0&&duration<=600,queryFn:()=>api<{date:string;duration_minutes:number;slots:{time:string;available:boolean}[]}>(`/appointments/availability?date=${day}&service_ids=${serviceIds.join(',')}`)});const blockedSlots=new Set(availability.data?.slots.filter(s=>!s.available).map(s=>s.time)||[]);
 // NOTE SỬA [03] Gửi lịch thật: giữ kiểm tra tài khoản và dữ liệu.
 const submit=useMutation({mutationFn:async()=>{
   // One browser may have multiple tabs logged in as different roles. Always verify the
   // live cookie session before creating a booking for the customer shown in the UI.
   const session=await api<{user:User}>('/auth/me');
   if(session.user.role!=='customer'||session.user.id!==user?.id){
     throw new Error('Phiên đăng nhập đã thay đổi. Hãy tải lại trang và đăng nhập lại đúng tài khoản Khách hàng.');
   }
   return api('/appointments',json('POST',{pet_id:Number(petId),service_ids:serviceIds,starts_at:new Date(`${day}T${time}:00+07:00`).toISOString(),notes,payment_method:paymentMethod}));
 },onSuccess:()=>{qc.invalidateQueries({queryKey:['appointments']});qc.invalidateQueries({queryKey:['dashboard']});toast.success('Đã đặt lịch! Admin sẽ phân công nhân viên cho lịch của bạn.');nav('/my-appointments');},onError:e=>toast.error(errorMessage(e))});
 if(pets.isLoading||services.isLoading)return <Loading/>;
 if(pets.error||services.error)return <ErrorNotice message="Không thể lấy dữ liệu đặt lịch. Vui lòng thử lại."/>;
 const remaining=duration,timeSlots=allTimes.filter(t=>{const [h,m]=t.split(':').map(Number);const minutes=h*60+m;if(minutes+remaining>1080)return false;const dt=new Date(`${day||todayDate}T${t}:00+07:00`);return dt.getTime()>Date.now()+30*60000;});
 return <><BookingHeader/><BookingSteps step={step}/>
 <div className="booking-grid"><div>{step===1&&<BookingPetServices pets={pets.data?.items||[]} services={services.data?.items||[]} petId={petId} setPetId={setPetId} serviceIds={serviceIds} setServiceIds={setServiceIds} setTime={setTime} duration={duration} selected={selected} availableServiceCount={availableServiceCount} totalPrice={totalPrice} onAddPet={()=>nav('/pets')}/>}
 {step===2&&<BookingDateTime availableDates={availableDates} todayDate={todayDate} day={day} setDay={setDay} time={time} setTime={setTime} timeSlots={timeSlots} blockedSlots={blockedSlots} isFetching={availability.isFetching} hasAvailability={!!availability.data} hasError={!!availability.error}/>}
 {step===3&&<BookingConfirmation pet={pet} selected={selected} day={day} time={time} remaining={remaining} totalPrice={totalPrice} notes={notes} setNotes={setNotes} paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} bankEnabled={!!paymentConfig.data?.bank}/>}
 {/* NOTE SỬA [04] Nút quay lại, tiếp tục và xác nhận. */}
 <div className="booking-actions">{step>1?<button className="button button-secondary" onClick={()=>setStep(step-1)}><ArrowLeft size={16}/> Quay lại</button>:<span/>}{step<3?<button className="button button-primary" disabled={step===1?(!petId||!serviceIds.length||duration>600):(!day||!time||!availability.data||!!availability.error||availability.isFetching||new Date(`${day}T${time}:00+07:00`).getUTCDay()===0||blockedSlots.has(time))} onClick={()=>setStep(step+1)}>Tiếp tục <ArrowRight size={16}/></button>:<button className="button button-primary" disabled={submit.isPending} onClick={()=>submit.mutate()}><CalendarCheck size={17}/>{submit.isPending?'Đang đặt lịch...':'Xác nhận đặt lịch'}</button>}</div></div>
 {/* NOTE SỬA [05] Khung tóm tắt bên cạnh, đổi vị trí bằng bố cục booking-grid. */}
 <BookingSummary pet={pet} selected={selected} day={day} time={time} duration={duration} totalPrice={totalPrice} paymentMethod={paymentMethod}/></div></>;
}
