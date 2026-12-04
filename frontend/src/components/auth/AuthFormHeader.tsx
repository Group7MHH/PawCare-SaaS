import {PawPrint} from 'lucide-react';

export function AuthFormHeader({isLogin}:{isLogin:boolean}){
 return (
  <>
   <div className="au-mbrand"><span className="sb-mark"><PawPrint size={20} fill="currentColor"/></span>PawCare</div>
   <span className="eyebrow">{isLogin?'Đăng nhập':'Tạo tài khoản'}</span>
   <h2>{isLogin?'Chào mừng bạn quay lại':'Bắt đầu cuốn sổ của bé'}</h2>
   <p>{isLogin?'Đăng nhập để tiếp tục quản lý lịch chăm sóc.':'Tạo tài khoản để lưu hồ sơ và đặt lịch cho thú cưng.'}</p>
  </>
 );
}
