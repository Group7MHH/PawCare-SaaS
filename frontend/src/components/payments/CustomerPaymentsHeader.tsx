/**
 * NOTE SỬA - CUSTOMER | TIÊU ĐỀ THANH TOÁN
 * - Sửa eyebrow/title/description; nút đặt lịch mới được truyền qua action từ pages/CustomerPayments.tsx. Kiểu chung: PageHero.
 * Tra cứu: docs/CODE_MAP.md.
 */
import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function CustomerPaymentsHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="TÀI CHÍNH CÁ NHÂN" title="Thanh toán"
   description="Theo dõi số tiền, mã giao dịch và tiến độ đối soát mọi lịch chăm sóc tại một nơi."
   action={action}/>
 );
}
