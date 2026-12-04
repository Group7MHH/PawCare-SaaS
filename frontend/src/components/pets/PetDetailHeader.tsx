import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function PetDetailHeader({petName,action}:{petName:string;action?:ReactNode}){
 return (
  <PageTitle eyebrow="HỒ SƠ THÚ CƯNG" title={`Hồ sơ của ${petName}`} description="Thông tin, sức khỏe và lịch sử chăm sóc trong một nơi." action={action}/>
 );
}
