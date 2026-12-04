/**
 * NOTE SỬA - ĐĂNG NHẬP/ĐĂNG KÝ | FORM
 * - Banner ở components/auth/AuthIntroduction.tsx, tiêu đề form ở AuthFormHeader.tsx. Đổi vị trí hai khu vực: chuyển nguyên khối trong auth-shell, kiểm tra CSS grid/flex.
 * - Tìm form-stack: các label, placeholder, input và button. Di chuyển nguyên label để đổi thứ tự nhập; giữ điều kiện !isLogin cho trường đăng ký. auth-switch là liên kết đổi chế độ.
 * - CSS: auth-shell, auth-card, auth-form-area trong notebook.css và CSS chung. Giữ required, pattern, minLength, submit/login/register.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {useState,type FormEvent} from 'react';
import {Link,Navigate} from 'react-router-dom';
import {ArrowRight,Eye,EyeOff,ShieldCheck,LoaderCircle} from 'lucide-react';
import {AuthIntroduction} from '../components/auth/AuthIntroduction';
import {AuthFormHeader} from '../components/auth/AuthFormHeader';
import {toast} from 'react-hot-toast';
import {useAuth} from '../lib/auth';
import {errorMessage} from '../lib/api';
export function AuthPage({mode}:{mode:'login'|'register'}){
 const {user,loading,login,register}=useAuth();
 const [busy,setBusy]=useState(false),[visible,setVisible]=useState(false);
 const [form,setForm]=useState({full_name:'',email:'',password:'',phone:''});
 if(loading)return <div className="auth-loading" role="status"><LoaderCircle size={24} className="spin"/>Đang tải...</div>;
 if(user)return <Navigate to={user.role==='customer'?'/overview':user.role==='staff'?'/staff/dashboard':'/admin/dashboard'} replace/>;
 const isLogin=mode==='login';
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);try{if(isLogin)await login(form.email,form.password);else await register(form);toast.success(isLogin?'Đăng nhập thành công':'Tạo tài khoản thành công');}catch(err){toast.error(errorMessage(err));}finally{setBusy(false);}}
 return <div className="auth-shell">
  <AuthIntroduction/>
  <div className="auth-form-area"><div className="auth-card">
   <AuthFormHeader isLogin={isLogin}/>
   <form onSubmit={submit} className="form-stack">
    {!isLogin&&<label className="field"><span>Họ và tên</span><input autoComplete="name" required minLength={2} maxLength={120} pattern="[\p{L}\p{M} ]+" title="Chỉ nhập chữ và khoảng trắng" placeholder="Nguyễn Văn A" value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></label>}
    <label className="field"><span>Địa chỉ email</span><input type="email" autoComplete="email" required placeholder="ban@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    {!isLogin&&<label className="field"><span>Số điện thoại (tùy chọn)</span><input type="tel" autoComplete="tel" placeholder="09xxxxxxxx" inputMode="numeric" maxLength={10} pattern="0[35789][0-9]{8}" title="Số di động Việt Nam gồm 10 chữ số" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>}
    <label className="field"><span>Mật khẩu</span><span className="password-wrap"><input minLength={8} required type={visible?'text':'password'} autoComplete={isLogin?'current-password':'new-password'} placeholder="Ít nhất 8 ký tự" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button type="button" aria-label={visible?'Ẩn mật khẩu':'Hiện mật khẩu'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>
    <button className="button button-primary btn-full" type="submit" disabled={busy}>{busy?'Đang xử lý...':isLogin?'Đăng nhập':'Tạo tài khoản'}{!busy&&<ArrowRight size={17}/>}</button>
   </form>
   <div className="auth-switch">{isLogin?'Chưa có tài khoản?':'Đã có tài khoản?'} <Link to={isLogin?'/register':'/login'}>{isLogin?'Đăng ký ngay':'Đăng nhập'}</Link></div>
   <div className="auth-security"><ShieldCheck size={15}/>Thông tin được bảo vệ bằng phiên đăng nhập an toàn</div>
  </div></div>
 </div>;
}
