/**
 * NOTE SỬA - DÙNG CHUNG | THÔNG TIN CÁ NHÂN
 * - Tiêu đề và thẻ hồ sơ ở components/profile. Form thông tin cơ bản và đổi mật khẩu nằm trong hai Panel tại return; đổi label, placeholder, button, title/sub ngay đây.
 * - Đổi thứ tự các Field hoặc hai Panel bằng cách di chuyển nguyên khối; giữ form và onSubmit tương ứng. Muốn chuyển thẻ hồ sơ sang phải: đổi thứ tự hai div trong profile-grid và CSS cột.
 * - AdminBankSettings embedded là phần ngân hàng chỉ dành cho Admin. Không bỏ điều kiện role hay xác thực mật khẩu. CSS profile-grid, profile-intro.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {ProfileIdentity} from '../components/profile/ProfileIdentity';
import {ProfileHeader} from '../components/profile/ProfileHeader';
import {useState,type FormEvent} from 'react';
import {useMutation} from '@tanstack/react-query';
import {toast} from 'react-hot-toast';
import {LockKeyhole,UserRound} from 'lucide-react';
import {api,errorMessage,json} from '../lib/api';
import {useAuth} from '../lib/auth';
import {Panel,Field} from '../components/UI';
import {AdminBankSettings} from './AdminBankSettings';
export function Profile(){const {user,updateUser,logout}=useAuth();const [form,setForm]=useState({full_name:user?.full_name||'',phone:user?.phone||'',address:user?.address||''}),[password,setPassword]=useState({current_password:'',new_password:''});const save=useMutation({mutationFn:()=>api<{user:typeof user}>('/auth/profile',json('PATCH',form)),onSuccess:d=>{if(d.user)updateUser(d.user);toast.success('Cập nhật thông tin thành công');},onError:e=>toast.error(errorMessage(e))});const change=useMutation({mutationFn:()=>api('/auth/password',json('PATCH',password)),onSuccess:()=>{toast.success('Đổi mật khẩu thành công');logout().catch(()=>{});},onError:e=>toast.error(errorMessage(e))});
 return <><ProfileHeader/><div className="profile-grid"><div><ProfileIdentity user={user}/></div><div><Panel title="Thông tin cơ bản" sub="Cập nhật hồ sơ liên hệ của bạn"><form className="form-stack" onSubmit={(e:FormEvent)=>{e.preventDefault();save.mutate();}}><Field label="Họ và tên"><input required minLength={2} maxLength={120} pattern="[\p{L}\p{M} ]+" title="Chỉ nhập chữ và khoảng trắng" value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></Field><Field label="Email"><input value={user?.email||''} disabled/></Field><div className="form-grid"><Field label="Số điện thoại"><input inputMode="numeric" maxLength={10} pattern="0[35789][0-9]{8}" title="Số di động Việt Nam gồm 10 chữ số" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></Field><Field label="Địa chỉ"><input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></Field></div><div className="modal-actions"><button className="button button-primary" disabled={save.isPending}><UserRound size={16}/> Lưu thay đổi</button></div></form></Panel><Panel title="Đổi mật khẩu" sub="Nên chọn mật khẩu mạnh, từ 8 ký tự trở lên"><form className="form-stack" onSubmit={e=>{e.preventDefault();change.mutate();}}><Field label="Mật khẩu hiện tại"><input type="password" autoComplete="current-password" required value={password.current_password} onChange={e=>setPassword({...password,current_password:e.target.value})}/></Field><Field label="Mật khẩu mới"><input type="password" autoComplete="new-password" required minLength={8} value={password.new_password} onChange={e=>setPassword({...password,new_password:e.target.value})}/></Field><div className="modal-actions"><button className="button button-secondary" disabled={change.isPending}><LockKeyhole size={16}/> Cập nhật mật khẩu</button></div></form></Panel></div></div>{user?.role==='admin'&&<AdminBankSettings embedded/>}</>;
}
