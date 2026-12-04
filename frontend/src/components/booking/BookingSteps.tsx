import {Check} from 'lucide-react';

export function BookingSteps({step}:{step:number}){
 return (
  <div className="steps"><div className={step>=1?'step active':'step'} aria-current={step===1?'step':undefined}><span>{step>1?<Check size={16}/>:1}</span>Thú cưng & dịch vụ</div><div className="step-line"/><div className={step>=2?'step active':'step'} aria-current={step===2?'step':undefined}><span>{step>2?<Check size={16}/>:2}</span>Thời gian</div><div className="step-line"/><div className={step>=3?'step active':'step'} aria-current={step===3?'step':undefined}><span>3</span>Xác nhận</div></div>
 );
}
