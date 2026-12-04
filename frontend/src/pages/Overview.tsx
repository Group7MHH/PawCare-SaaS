import {useAuth} from '../lib/auth';
import {CustomerWelcomeCover} from '../components/dashboard/CustomerWelcomeCover';
import {CustomerQuickLinks} from '../components/dashboard/CustomerQuickLinks';
import {CustomerDashboardHeader} from '../components/dashboard/CustomerDashboardHeader';

/**
 * Customer dashboard is intentionally action-focused.
 * Pet cards, upcoming appointment previews and the activity journal belong
 * on their dedicated pages instead of being repeated on this landing screen.
 */
export function Overview(){
 const {user}=useAuth();
 const firstName=user?.full_name.trim().split(/\s+/).slice(-1)[0]||'bạn';
 return <div className="nb-dashboard nb-customer-dashboard pc-customer-home">
  <CustomerDashboardHeader firstName={firstName}/>

  <CustomerWelcomeCover/>

  <CustomerQuickLinks/>
 </div>;
}
