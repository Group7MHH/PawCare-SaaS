import {greeting} from '../../lib/greeting';

// Customer overview: edit the greeting and welcome message here.
export function CustomerDashboardHeader({firstName}:{firstName:string}){
 return (
  <header className="nb-intro nb-enter">
   <div>
    <span className="nb-overline"><span className="nb-overline-dot"/> TỔNG QUAN KHÁCH HÀNG</span>
    <h1>{greeting()}, {firstName}<span className="nb-hello-mark">.</span></h1>
    <p>Chào mừng trở lại PawCare. Bạn muốn chăm sóc bé như thế nào hôm nay?</p>
   </div>
  </header>
 );
}
