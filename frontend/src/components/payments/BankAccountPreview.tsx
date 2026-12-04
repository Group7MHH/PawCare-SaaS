/**
 * NOTE SỬA - ADMIN | XEM TRƯỚC THÔNG TIN NGÂN HÀNG
 * - Sửa các nhãn trong pc-bank-preview; form.name/account/owner phản ánh dữ liệu nhập. CSS: pc-bank-preview trong payment-admin-polish.css.
 * - Không hardcode số tài khoản hoặc QR. Đổi vị trí khung xem trước ở pages/AdminBankSettings.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Banknote,CheckCircle2} from 'lucide-react';
import {resolveVietQrBin} from '../../lib/vietqr';

type Bank={name:string;account:string;owner:string};
type FormBank=Bank&{enabled:boolean};


export function BankAccountPreview({form}:{form:FormBank}){
 return (
  <section className="pc-bank-preview">
     <div className="pc-bank-preview-head"><Banknote size={21}/><span>PREVIEW / PAYMENT</span><span>PAWCARE</span></div>
     <div className="pc-bank-preview-body"><small>THÔNG TIN NHẬN CHUYỂN KHOẢN</small><strong>{form.name||'Tên ngân hàng'}</strong><b>{form.account||'•••• •••• ••••'}</b><span>{form.owner||'Tên chủ tài khoản'}</span></div>
     {resolveVietQrBin(form.name)&&/^[0-9]{6,19}$/.test(form.account)&&form.owner.trim()&&<div style={{padding:'12px',textAlign:'center'}}><img width={128} height={128} alt="VietQR tài khoản nhận tiền, chưa gắn số tiền" referrerPolicy="no-referrer" src={`https://img.vietqr.io/image/${resolveVietQrBin(form.name)}-${form.account}-qr_only.png?accountName=${encodeURIComponent(form.owner.trim())}`}/><small style={{display:'block'}}>Mã QR xem trước · chưa gắn giao dịch</small></div>}
     <div className="pc-bank-preview-foot"><CheckCircle2 size={16}/>{form.enabled?'Đang cho phép chuyển khoản':'Đang tạm ngừng chuyển khoản'}</div>
    </section>
 );
}
