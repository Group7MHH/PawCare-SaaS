/**
 * NOTE SỬA - ADMIN/STAFF | TIÊU ĐỀ LỊCH HẸN
 * - role điều khiển title và description theo vai trò. Sửa chữ ở đúng vế điều kiện; eyebrow là dòng nhỏ dùng chung. Vị trí trang cha: AdminAppointments.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function AdminStaffAppointmentsHeader({role}:{role?:'admin'|'staff'|'customer'}){
 return (
  <PageTitle eyebrow="VẬN HÀNH & CHĂM SÓC" title={role==='admin'?'Quản lý lịch hẹn và thanh toán':'Quản lý lịch hẹn'} description={role==='staff'?'Theo dõi và cập nhật lịch được giao.':'Phân công nhân viên và theo dõi dịch vụ chăm sóc.'}/>
 );
}
