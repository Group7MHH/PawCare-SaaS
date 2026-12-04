import type {ReactNode} from 'react';
import {PageTitle} from '../UI';

export function CustomerAppointmentsHeader({action}:{action?:ReactNode}){
 return (
  <PageTitle eyebrow="LỊCH HẸN CỦA TÔI" title="Lịch hẹn của tôi" description="Theo dõi hành trình chăm sóc của bé và quản lý các cuộc hẹn." action={action}/>
 );
}
