/**
 * NOTE SỬA - CUSTOMER | LỜI CHÀO
 * - Sửa dòng chữ nhỏ, h1 và p; firstName là tên từ tài khoản, greeting() tạo lời chào theo giờ ở lib/greeting.ts.
 * - CSS: nb-intro, nb-hello-mark trong notebook.css. Không đổi tên người dùng bằng chuỗi cứng.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {greeting} from '../../lib/greeting';

// Customer overview: edit the greeting and welcome message here.
export function CustomerDashboardHeader({firstName}:{firstName:string}){
 return (
  <header className="nb-intro nb-enter">
   <div>
    <span className="nb-overline"><span className="nb-overline-dot"/> TỔNG QUAN KHÁCH HÀNG</span>
    <h1>{greeting()}, {firstName}<span className="nb-hello-mark">.</span></h1>
    <p>Chào mừng trở lại PawCare. Bạn muốn chăm sóc bé như thế nào hôm nay?</p>
   </div>
  </header>
 );
}
