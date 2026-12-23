/**
 * NOTE SỬA - DÙNG CHUNG | ROUTE VÀ THỨ TỰ CSS
 * - Muốn tìm trang từ URL: tìm path trong AppRoutes, xem component bên trong element rồi Ctrl+P tên file. Menu nằm trong components/Layout.tsx.
 * - Các hàm Protected, RolePage, StaffOnly, AdminOnly chặn truy cập theo vai trò; không bỏ chúng để sửa giao diện. Đổi route phải đồng bộ Link/to và điều hướng.
 * - Thứ tự import CSS quyết định lớp ghi đè; CSS sau có thể thắng nếu độ ưu tiên selector bằng nhau. Không đảo thứ tự chỉ để sửa màu. Vị trí thông báo: Toaster position; thời gian hiện: duration (ms).
 * Tra cứu toàn dự án: docs/CODE_MAP.md.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Navigate,Route,Routes,useLocation} from 'react-router-dom';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query';
import {Toaster} from 'react-hot-toast';
import {AuthProvider,useAuth} from './lib/auth';
import {roleHomePath} from './lib/api';
import {Layout} from './components/Layout';
import {Loading} from './components/UI';
import {AuthPage} from './pages/AuthPage';
import {Overview} from './pages/Overview';
import {PetsPage,PetDetail} from './pages/Pets';
import {Booking} from './pages/Booking';
import {CustomerServices} from './pages/CustomerServices';
import {MyAppointments} from './pages/MyAppointments';
import {CustomerPayments} from './pages/CustomerPayments';
import {AdminDashboard} from './pages/AdminDashboard';
import {AdminAppointments} from './pages/AdminAppointments';
import {Customers} from './pages/Customers';
import {Catalog} from './pages/Catalog';
import {Profile} from './pages/Profile';
import {Team} from './pages/Team';
import {Accounts} from './pages/Accounts';
import {StaffDashboard} from './pages/StaffDashboard';
// NOTE SỬA [01] CSS nền đến CSS riêng; giữ thứ tự hiện tại.
import './styles.css';
import './pages.css';
import './notebook.css';
import './care-polish.css';
import './payment-care.css';
import './customer-payments.css';
import './payment-admin-polish.css';
import './service-art-repair.css';
import './workflow-integrity.css';
import './appointment-workflow.css';
import './customer-dashboard.css';
import './modal-polish.css';
import './my-appointments.css';
const queryClient=new QueryClient({defaultOptions:{queries:{staleTime:30_000,retry:1}}});
// NOTE SỬA [02] Bảo vệ route và phân quyền.
function Protected(){const {user,loading}=useAuth();const location=useLocation();if(loading)return <Loading/>;if(!user)return <Navigate to="/login" state={{from:location}} replace/>;return <Layout/>;}
function RolePage({children,admin=false}:{children:React.ReactNode;admin?:boolean}){const {user}=useAuth();return user&&(admin?user.role!=='customer':user.role==='customer')?<>{children}</>:<Navigate to={roleHomePath(user?.role)} replace/>;}
function StaffOnly({children}:{children:React.ReactNode}){const {user}=useAuth();return user?.role==='staff'?<>{children}</>:<Navigate to={roleHomePath(user?.role)} replace/>;}
function AdminOnly({children}:{children:React.ReactNode}){const {user}=useAuth();return user&&user.role==='admin'?<>{children}</>:<Navigate to={roleHomePath(user?.role)} replace/>;}
function Home(){const {user,loading}=useAuth();if(loading)return <Loading/>;return <Navigate to={roleHomePath(user?.role)} replace/>;}
// NOTE SỬA [03] Danh sách URL và component của từng màn hình.
function AppRoutes(){return <Routes><Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/register" element={<AuthPage mode="register"/>}/><Route path="/" element={<Home/>}/><Route element={<Protected/>}><Route path="/overview" element={<RolePage><Overview/></RolePage>}/><Route path="/pets" element={<RolePage><PetsPage/></RolePage>}/><Route path="/pets/:id" element={<RolePage><PetDetail/></RolePage>}/><Route path="/services" element={<RolePage><CustomerServices/></RolePage>}/><Route path="/book" element={<RolePage><Booking/></RolePage>}/><Route path="/my-appointments" element={<RolePage><MyAppointments/></RolePage>}/><Route path="/payments" element={<RolePage><CustomerPayments/></RolePage>}/><Route path="/profile" element={<Profile/>}/><Route path="/admin/team" element={<AdminOnly><Team/></AdminOnly>}/><Route path="/admin/accounts" element={<AdminOnly><Accounts/></AdminOnly>}/><Route path="/admin/payment-settings" element={<AdminOnly><Navigate to="/profile" replace/></AdminOnly>}/><Route path="/staff/dashboard" element={<StaffOnly><StaffDashboard/></StaffOnly>}/><Route path="/staff/appointments" element={<StaffOnly><AdminAppointments/></StaffOnly>}/><Route path="/admin/dashboard" element={<AdminOnly><AdminDashboard/></AdminOnly>}/><Route path="/admin/appointments" element={<AdminOnly><AdminAppointments/></AdminOnly>}/><Route path="/admin/customers" element={<AdminOnly><Customers/></AdminOnly>}/><Route path="/admin/catalog" element={<AdminOnly><Catalog/></AdminOnly>}/></Route><Route path="*" element={<Home/>}/></Routes>;}
// NOTE SỬA [04] Toaster: vị trí và thời gian thông báo.
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><QueryClientProvider client={queryClient}><BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter><Toaster position="top-right" toastOptions={{duration:3500,style:{fontFamily:'Be Vietnam Pro,sans-serif',fontSize:13}}}/></QueryClientProvider></React.StrictMode>);
