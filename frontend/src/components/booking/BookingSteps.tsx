/**
 * NOTE SỬA - ĐẶT LỊCH | THANH 3 BƯỚC
 * - Sửa chữ của từng bước trong div step; class active điều khiển màu bước đang chọn. CSS: .steps, .step, .step-line trong các stylesheet chung.
 * - Không đổi thứ tự bước chỉ bằng cách kéo thẻ; step trong Booking.tsx quyết định nội dung và điều kiện chuyển bước.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Check} from 'lucide-react';

export function BookingSteps({step}:{step:number}){
 return (
  <div className="steps"><div className={step>=1?'step active':'step'} aria-current={step===1?'step':undefined}><span>{step>1?<Check size={16}/>:1}</span>Thú cưng & dịch vụ</div><div className="step-line"/><div className={step>=2?'step active':'step'} aria-current={step===2?'step':undefined}><span>{step>2?<Check size={16}/>:2}</span>Thời gian</div><div className="step-line"/><div className={step>=3?'step active':'step'} aria-current={step===3?'step':undefined}><span>3</span>Xác nhận</div></div>
 );
}
