/**
 * NOTE SỬA - ADMIN | FORM THÊM/SỬA DỊCH VỤ
 * - Sửa label, placeholder, title của Modal. Danh mục và danh sách thời lượng là các option; đổi quy tắc phải kiểm tra backend. Để đổi vị trí đơn giá/mô tả, chuyển cả Field.
 * - Giá thật được cập nhật từ form qua save; giữ tên field, chuyển đổi kiểu số và validation.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {useState,type FormEvent} from 'react';
import {useMutation,useQueryClient} from '@tanstack/react-query';
import {toast} from 'react-hot-toast';
import {api,errorMessage,json,type Service} from '../../lib/api';
import {Modal,Field} from '../UI';

type ServiceForm={name:string;category:string;description:string;duration_minutes:string;price:string;is_active:boolean};
const emptyService:ServiceForm={name:'',category:'Spa',description:'',duration_minutes:'60',price:'180000',is_active:true};
export function ServiceEditor({entry,onClose}:{entry:Service|null;onClose:()=>void}){const qc=useQueryClient();const [form,setForm]=useState<ServiceForm>(entry?{name:entry.name,category:entry.category,description:entry.description||'',duration_minutes:String(entry.duration_minutes),price:String(entry.price),is_active:!!entry.is_active}:emptyService);const save=useMutation({mutationFn:()=>api(entry?`/services/${entry.id}`:'/services',json(entry?'PATCH':'POST',{...form,duration_minutes:Number(form.duration_minutes),price:Number(form.price)})),onSuccess:()=>{qc.invalidateQueries({queryKey:['services']});toast.success('Đã lưu dịch vụ');onClose();},onError:e=>toast.error(errorMessage(e))});return <Modal title={entry?'Chỉnh sửa dịch vụ':'Thêm dịch vụ mới'} onClose={onClose}><form className="form-stack" onSubmit={(e:FormEvent)=>{e.preventDefault();save.mutate();}}><Field label="Tên dịch vụ"><input required minLength={2} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></Field><div className="form-grid"><Field label="Danh mục"><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Spa</option><option>Chăm sóc</option><option>Sức khỏe</option><option>Khác</option></select></Field><Field label="Thời lượng (phút)"><select value={form.duration_minutes} onChange={e=>setForm({...form,duration_minutes:e.target.value})}>{[30,60,90,120,150,180,240].map(n=><option key={n} value={n}>{n} phút</option>)}</select></Field></div><Field label="Đơn giá (VNĐ)"><input required type="number" min={0} value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></Field><Field label="Mô tả"><textarea rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></Field><label className="checkbox-line"><input type="checkbox" checked={form.is_active} onChange={e=>setForm({...form,is_active:e.target.checked})}/> Đang cung cấp</label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Hủy</button><button disabled={save.isPending} className="button button-primary">Lưu dịch vụ</button></div></form></Modal>;
}
