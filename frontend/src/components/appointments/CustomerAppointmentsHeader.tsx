/**
 * NOTE SỬA - CUSTOMER | TIÊU ĐỀ LỊCH HẸN
 * - Sửa eyebrow/title/description trong PageTitle. Nút Đặt lịch mới được truyền từ pages/MyAppointments.tsx qua action; sửa chữ và Link ở trang cha.
 * Tra cứu: docs/CODE_MAP.md.
 */
import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function CustomerAppointmentsHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="LỊCH HẸN CỦA TÔI" title="Lịch hẹn của tôi" description="Theo dõi hành trình chăm sóc của bé và quản lý các cuộc hẹn." action={action}/>
 );
}
