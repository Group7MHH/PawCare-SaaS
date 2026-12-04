import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {PageHero} from '../PageHero';

export function CustomerServicesHeader(){
 return (
  <PageHero eyebrow="DỊCH VỤ" title="Chăm sóc chu đáo, trọn vẹn từng khoảnh khắc." description="Khám phá những dịch vụ phù hợp với bé cưng. Xem giá minh bạch và đặt lịch trực tiếp trên PawCare." tone="sage" visual="service" action={<><a className="button button-primary" href="#danh-muc">Khám phá dịch vụ <ArrowRight size={17}/></a><Link className="button button-secondary" to="/book">Đặt lịch chăm sóc</Link></>}/>
 );
}
