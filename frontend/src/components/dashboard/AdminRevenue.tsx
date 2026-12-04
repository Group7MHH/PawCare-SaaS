/**
 * NOTE SỬA - ADMIN | DOANH THU
 * - Tìm h2/strong và các nhãn trong nb-admin-revenue để đổi chữ. Số liệu stats là dữ liệu thật; money định dạng VNĐ. RevenueGraph là biểu đồ.
 * - Đổi vị trí ô số liệu: chuyển cả khối div tương ứng, giữ biểu thức stats. Đổi màu/khoảng cách: notebook.css, nb-admin-revenue và nb-revenue-total.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {ChartNoAxesCombined} from 'lucide-react';
import {money,type Stats} from '../../lib/api';
import {RevenueGraph} from './RevenueGraph';

export function AdminRevenue({stats,series}:{stats:Stats['stats'];series:Stats['series']}){
 return (
  <section className="nb-admin-revenue nb-enter"><div className="nb-admin-revenue-header"><div><span className="nb-section-kicker">01 / DOANH THU</span><h2>Doanh thu dự tính</h2></div><span className="nb-revenue-period"><ChartNoAxesCombined size={16}/> 6 THÁNG</span></div><div className="nb-revenue-total"><strong>{money(stats.revenue||0)}</strong><span>Giá trị lịch không bị hủy, chưa đồng nghĩa đã thu tiền.</span></div><div className="pc-finance-ledger" aria-label="Dòng tiền thanh toán">
    <span><small>Đã thu, chưa hoàn</small><strong>{money(stats.collected||0)}</strong></span>
    <span><small>Chưa thanh toán / Chờ thanh toán</small><strong>{money((Number(stats.unpaid)||0)+(Number(stats.awaiting_payment)||0))}</strong></span>
    <span><small>Chờ đối soát</small><strong>{money(stats.pending_review||0)}</strong></span>
   </div><RevenueGraph series={series}/><h2 style={{marginTop:24}}>Doanh thu thực thu</h2><div className="nb-revenue-total"><strong>{money(stats.collected||0)}</strong><span>Chỉ giao dịch được xác nhận đã thanh toán.</span></div><RevenueGraph series={series} field="collected"/><div className="nb-revenue-foot"><span>PAWCARE / FINANCIAL JOURNAL</span><span>Đơn vị: VNĐ</span></div></section>
 );
}
