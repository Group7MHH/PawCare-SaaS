/**
 * NOTE SỬA - CUSTOMER | DANH MỤC DỊCH VỤ
 * - Tiêu đề/banner: CustomerServicesHeader; ba bước: ServiceBookingSteps; chân trang: CustomerServicesFooter (components/services). Đổi thứ tự bằng chuyển nguyên component trong return.
 * - Tiêu đề danh mục: tìm pc-services-heading. Thẻ dịch vụ: components/ServiceCards.tsx; giá/giờ lấy API. CSS: care-polish.css, service-art-repair.css và notebook.css; tìm đúng className.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {useQuery} from '@tanstack/react-query';
import {api,type Service} from '../lib/api';
import {ServiceCards} from '../components/ServiceCards';
import {ErrorNotice,Loading} from '../components/UI';
import {CustomerServicesHeader} from '../components/services/CustomerServicesHeader';
import {ServiceBookingSteps} from '../components/services/ServiceBookingSteps';
import {CustomerServicesFooter} from '../components/services/CustomerServicesFooter';

/** Customer-facing catalogue. Uses the current active services API; no new backend workflow. */
export function CustomerServices(){
 const services=useQuery({queryKey:['services'],queryFn:()=>api<{items:Service[]}>('/services')});
 return <div className="pc-services-landing">
  <CustomerServicesHeader/>
  <ServiceBookingSteps/>
  <section id="danh-muc" className="pc-services-collection">
   <div className="pc-services-heading"><div><span className="pc-service-kicker">DANH MỤC DỊCH VỤ</span><h2>Bé cần chăm sóc gì?</h2></div><p>Giá và thời lượng được lấy trực tiếp từ danh mục hiện tại của cửa hàng.</p></div>
   {services.isLoading?<Loading/>:services.error?<ErrorNotice message="Không thể tải danh sách dịch vụ. Vui lòng thử lại."/>:
    <ServiceCards services={services.data?.items||[]}/>}
  </section>
  <CustomerServicesFooter/>
 </div>;
}
