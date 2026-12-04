/**
 * NOTE SỬA - CUSTOMER | BỐ CỤC TRANG CHỦ
 * - Đổi lời chào: CustomerDashboardHeader.tsx; banner: CustomerWelcomeCover.tsx; các nút nhanh: CustomerQuickLinks.tsx (components/dashboard).
 * - Muốn nút nhanh nằm trên banner: cắt cả CustomerQuickLinks rồi dán ngay trước CustomerWelcomeCover trong return; không đổi props firstName.
 * - CSS: customer-dashboard.css và notebook.css. Chỉ sửa bố cục trang này, tránh sửa PageHero dùng chung.
 * Tra cứu toàn dự án: docs/CODE_MAP.md.
 */
import {useAuth} from '../lib/auth';
import {CustomerWelcomeCover} from '../components/dashboard/CustomerWelcomeCover';
import {CustomerQuickLinks} from '../components/dashboard/CustomerQuickLinks';
import {CustomerDashboardHeader} from '../components/dashboard/CustomerDashboardHeader';

/**
 * Customer dashboard is intentionally action-focused.
 * Pet cards, upcoming appointment previews and the activity journal belong
 * on their dedicated pages instead of being repeated on this landing screen.
 */
export function Overview(){
 const {user}=useAuth();
 const firstName=user?.full_name.trim().split(/\s+/).slice(-1)[0]||'bạn';
 return <div className="nb-dashboard nb-customer-dashboard pc-customer-home">
  {/* NOTE SỬA [01] Lời chào theo tên. */}
  <CustomerDashboardHeader firstName={firstName}/>

  {/* NOTE SỬA [02] Banner và nút đặt lịch. */}
  <CustomerWelcomeCover/>

  {/* NOTE SỬA [03] Menu nhanh: chuyển lên trước banner nếu muốn. */}
  <CustomerQuickLinks/>
 </div>;
}
