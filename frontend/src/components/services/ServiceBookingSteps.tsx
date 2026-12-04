/**
 * NOTE SỬA - CUSTOMER | 3 BƯỚC ĐẶT LỊCH TRÊN DANH MỤC
 * - Sửa chữ trong span và số trong b; chuyển nguyên span nếu đổi bố cục minh họa. CSS pc-service-process. Trình tự thực tế do trang Booking điều khiển.
 * Tra cứu: docs/CODE_MAP.md.
 */


export function ServiceBookingSteps(){
 return (
  <div className="pc-service-process" aria-label="Các bước đặt lịch">
   <span><b>01</b> Chọn dịch vụ</span><span><b>02</b> Chọn ngày và giờ</span><span><b>03</b> Xác nhận lịch hẹn</span>
  </div>
 );
}
