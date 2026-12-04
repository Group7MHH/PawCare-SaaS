import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function TeamHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="NHÂN SỰ" title="Thành viên cửa hàng"
  description="Danh sách Staff và Admin. Cấp hoặc thu hồi quyền Staff trực tiếp trong Quản lý tài khoản."
  action={action}/>
 );
}
