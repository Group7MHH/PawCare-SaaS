/**
 * NOTE SỬA - CUSTOMER | TIÊU ĐỀ HỒ SƠ CHI TIẾT
 * - petName lấy từ hồ sơ đang mở; sửa phần chữ cố định trong title/description. Nút chỉnh sửa/xóa được truyền qua action ở Pets.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function PetDetailHeader({petName,action}:{petName:string;action?:ReactNode}){
 return (
  <PageTitle eyebrow="HỒ SƠ THÚ CƯNG" title={`Hồ sơ của ${petName}`} description="Thông tin, sức khỏe và lịch sử chăm sóc trong một nơi." action={action}/>
 );
}
