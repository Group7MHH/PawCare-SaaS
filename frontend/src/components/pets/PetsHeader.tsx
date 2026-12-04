import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function PetsHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="QUẢN LÝ THÚ CƯNG" title="Thú cưng của tôi" description="Mỗi hồ sơ là một cuốn nhật ký chăm sóc riêng, được lưu giữ ngăn nắp tại PawCare." action={action}/>
 );
}
