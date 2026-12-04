/**
 * NOTE SỬA - ADMIN | TIÊU ĐỀ DỊCH VỤ & NHÂN VIÊN
 * - Sửa eyebrow/title/description; nút được truyền qua action tại pages/Catalog.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function AdminCatalogHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="QUẢN LÝ TRUNG TÂM" title="Dịch vụ & nhân viên" description="Quản lý danh mục chăm sóc và đội ngũ chuyên nghiệp của PawCare." action={action}/>
 );
}
