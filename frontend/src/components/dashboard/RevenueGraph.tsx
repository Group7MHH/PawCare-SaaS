/**
 * NOTE SỬA - ADMIN | BIỂU ĐỒ DOANH THU
 * - Tìm series, month, revenue, collected để xem dữ liệu biểu đồ; nhãn và cột nằm trong return. Không thay số liệu thật bằng số cố định.
 * - Đổi màu cột, chiều cao, khoảng cách: tìm nb-revenue-graph, nb-chart-bars trong notebook.css. Đổi vị trí biểu đồ trong AdminRevenue.tsx.
 * Xem docs/CODE_MAP.md để tìm trang cha.
 */
import {money,type Stats} from '../../lib/api';

export function RevenueGraph({series,field='revenue'}:{series:Stats['series'];field?:'revenue'|'collected'}){
 const now=new Date();
 const last6=Array.from({length:6},(_,i)=>{const d=new Date(now.getFullYear(),now.getMonth()-5+i,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;});
 const vals=last6.map(month=>series?.find(s=>s.month===month)?.[field]||0);
 const max=Math.max(...vals,1);
 const compact=(v:number)=>new Intl.NumberFormat('vi-VN',{notation:'compact',maximumFractionDigits:1}).format(v);
 return <div className="nb-revenue-graph"><div className="nb-chart-guides" aria-hidden="true"><span/><span/><span/><span/></div><div className="nb-chart-bars" role="group" aria-label={field==='collected'?'Thực thu theo tháng xác nhận thanh toán':'Doanh thu dự tính theo tháng đặt lịch'}>{last6.map((m,i)=><div className={`nb-chart-col ${i===5?'current':''}`} key={m} title={`Tháng ${m.slice(-2)}/${m.slice(0,4)}: ${money(vals[i])}`} aria-label={`Tháng ${m.slice(-2)}: ${money(vals[i])}`}><span className="nb-chart-value">{vals[i]>0?compact(vals[i]):'—'}</span><div className="nb-chart-column-rail"><span className="nb-chart-column" style={{height:`${vals[i]>0?Math.max(vals[i]/max*100,5):0}%`,animationDelay:`${i*70}ms`}}/></div><span className="nb-chart-label">Thg {m.slice(-2)}</span></div>)}</div></div>;
}
