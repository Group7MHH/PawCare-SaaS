/**
 * NOTE SỬA - ĐẶT LỊCH | TIÊU ĐỀ
 * - Sửa eyebrow, title, description trong PageTitle. Chỉ ảnh hưởng màn hình đặt lịch. CSS chung ở PageHero; di chuyển header ở pages/Booking.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function BookingHeader(){
 return (
  <PageTitle eyebrow="ĐẶT LỊCH TRỰC TUYẾN" title="Đặt lịch chăm sóc" description="Chọn dịch vụ yêu thích và thời gian phù hợp cho bé cưng."/>
 );
}
