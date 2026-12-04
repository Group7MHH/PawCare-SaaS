/**
 * NOTE SỬA - ADMIN | FORM NHÂN VIÊN
 * - Sửa title, Field label, placeholder và thứ tự các Field; giữ điều kiện tạo/sửa, dữ liệu form và save. Không thay quy tắc tài khoản hay quyền từ UI.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {useState,type FormEvent} from 'react';
import {useMutation,useQueryClient} from '@tanstack/react-query';
import {toast} from 'react-hot-toast';
import {api,errorMessage,json,type Staff} from '../../lib/api';
import {Modal,Field} from '../UI';

type StaffForm={full_name:string;email:string;phone:string;password:string;specialty:string;bio:string;is_active:boolean};
const emptyStaff:StaffForm={full_name:'',email:'',phone:'',password:'',specialty:'Chăm sóc thú cưng',bio:'',is_active:true};
export function StaffEditor({entry,onClose}:{entry:Staff|null;onClose:()=>void}){const qc=useQueryClient();const [form,setForm]=useState<StaffForm>(entry?{full_name:entry.full_name,email:entry.email,phone:entry.phone||'',password:'',specialty:entry.specialty||'',bio:entry.bio||'',is_active:!!entry.is_active}:emptyStaff);const save=useMutation({mutationFn:()=>api(entry?`/staff/${entry.id}`:'/staff',json(entry?'PATCH':'POST',entry?{specialty:form.specialty,bio:form.bio,is_active:form.is_active}:{...form})),onSuccess:()=>{qc.invalidateQueries({queryKey:['staff']});toast.success('Đã lưu thông tin nhân viên');onClose();},onError:e=>toast.error(errorMessage(e))});return <Modal title={entry?'Chỉnh sửa nhân viên':'Thêm nhân viên mới'} onClose={onClose}><form className="form-stack" onSubmit={(e:FormEvent)=>{e.preventDefault();save.mutate();}}><div className="form-grid"><Field label="Họ và tên"><input required disabled={!!entry} placeholder="Ví dụ: Trần Mạnh Hùng" minLength={2} value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></Field><Field label="Số điện thoại"><input disabled={!!entry} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></Field></div><Field label="Email"><input type="email" required disabled={!!entry} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></Field>{!entry&&<Field label="Mật khẩu khởi tạo (khuyên dùng lời mời email thay thế)"><input type="password" minLength={12} required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></Field>}<Field label="Chuyên môn"><input value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})}/></Field><Field label="Giới thiệu"><textarea rows={3} value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})}/></Field><label className="checkbox-line"><input type="checkbox" checked={form.is_active} onChange={e=>setForm({...form,is_active:e.target.checked})}/> Đang hoạt động</label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Hủy</button><button disabled={save.isPending} className="button button-primary">Lưu nhân viên</button></div></form></Modal>;
}
