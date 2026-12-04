import {ShieldCheck} from 'lucide-react';
import {Panel} from '../UI';
import type {User} from '../../lib/api';

export function ProfileIdentity({user}:{user:User|null|undefined}){
 return (
  <Panel><div className="profile-intro"><div className="profile-avatar">{user?.full_name?.[0]}</div><h2>{user?.full_name}</h2><p>{user?.email}</p><span className="mini-tag">{user?.role==='admin'?'Quản trị viên':user?.role==='staff'?'Nhân viên':'Khách hàng'}</span></div><div className="profile-safe"><ShieldCheck size={21}/><span>Tài khoản của bạn được bảo vệ bằng mật khẩu mã hóa và phiên truy cập riêng.</span></div></Panel>
 );
}
