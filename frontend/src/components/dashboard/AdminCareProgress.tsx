/**
 * NOTE SỬA - ADMIN | TIẾN TRÌNH CHĂM SÓC
 * - Sửa nhãn, phần trăm hiển thị và danh sách trạng thái trong return. percent, confirmed, allStatuses và statuses là props từ trang AdminDashboard.
 * - Muốn đổi màu vòng hoặc bố cục: tìm className tương ứng trong notebook.css. Không đổi công thức phần trăm chỉ để làm đẹp.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import type {CSSProperties} from 'react';
import {Activity} from 'lucide-react';
import type {Stats} from '../../lib/api';
import {Badge} from '../UI';

export function AdminCareProgress({percent,confirmed,allStatuses,statuses}:{percent:number;confirmed:number;allStatuses:number;statuses:Stats['statuses']}){
 return (
  <section className="nb-paper-panel nb-admin-progress nb-enter"><div className="nb-section-heading"><div><span className="nb-section-kicker">03 / TRẠNG THÁI</span><h2>Tiến trình chăm sóc</h2></div><Activity size={18}/></div><div className="nb-admin-progress-figure"><div className="nb-progress-ring" style={{'--progress':`${percent}%`} as CSSProperties} role="img" aria-label={`${percent}% lịch đã được tiếp nhận`}><div><strong>{percent}%</strong><small>Đã tiếp nhận</small></div></div><div className="nb-progress-count"><strong>{confirmed}<span> / {allStatuses}</span></strong><small>Lịch đã được tiếp nhận hoặc hoàn thành</small></div></div><div className="nb-progress-statuses">{(statuses||[]).map(s=><div key={s.status}><Badge status={s.status}/><strong>{s.value}</strong></div>)}</div></section>
 );
}
