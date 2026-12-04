/**
 * NOTE SỬA - STAFF | 4 Ô THỐNG KÊ
 * - Sửa nhãn small và thứ tự 01–04. Để đưa ô Sắp tới lên trước ô Chờ xác nhận, chuyển cả div chứa ô tương ứng; giữ strong chứa biến đếm.
 * - CSS: nb-staff-figures trong notebook.css; grid-template-columns đổi số cột. Dữ liệu đếm được tính ở StaffDashboard.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */


export function StaffWorkStats({pendingCount,inProgress,upcomingCount}:{pendingCount:number;inProgress:number;upcomingCount:number}){
 return (
  <div className="nb-staff-figures nb-enter" aria-label="Tổng quan công việc"><div><span className="nb-staff-num-index">01</span><strong>{pendingCount+inProgress}</strong><small>Lịch cần xử lý</small></div><div><span className="nb-staff-num-index amber">02</span><strong>{pendingCount}</strong><small>Chờ xác nhận</small></div><div><span className="nb-staff-num-index blue">03</span><strong>{upcomingCount}</strong><small>Sắp tới</small></div><div><span className="nb-staff-num-index green">04</span><strong>{inProgress}</strong><small>Đang chăm sóc</small></div></div>
 );
}
