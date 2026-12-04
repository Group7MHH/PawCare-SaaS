/**
 * NOTE SỬA - ADMIN | XÁC NHẬN XÓA DỊCH VỤ
 * - Sửa chữ title của Modal, các đoạn mô tả và nút; giữ dữ liệu preview và cảnh báo ảnh hưởng. Không bỏ điều kiện ready, xác nhận tên hoặc dữ liệu gửi API.
 * - CSS modal dùng chung; muốn đổi độ rộng, chỉnh Modal và selector tương ứng, kiểm tra mobile.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {useState} from 'react';
import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query';
import {toast} from 'react-hot-toast';
import {api,errorMessage,json,type Service} from '../../lib/api';
import {Loading,ErrorNotice,Modal,Field} from '../UI';

type ServiceDeletePreview={service_id:number;service_name:string;appointments:number;active_appointments:number;completed_appointments:number;care_records:number;multi_service_appointments:number};
export function ServiceDeleteDialog({entry,onClose}:{entry:Service;onClose:()=>void}){
 const qc=useQueryClient();
 const [confirmationName,setConfirmationName]=useState('');
 const preview=useQuery({queryKey:['service-delete-preview',entry.id],queryFn:()=>api<ServiceDeletePreview>(`/services/${entry.id}/delete-preview`),refetchOnWindowFocus:true});
 const remove=useMutation({
  mutationFn:()=>api<{deleted_appointments:number}>(`/services/${entry.id}/permanent-delete`,json('POST',{confirmation_name:confirmationName,expected_appointments:preview.data!.appointments})),
  onSuccess:data=>{qc.invalidateQueries({queryKey:['services']});qc.invalidateQueries({queryKey:['appointments']});qc.invalidateQueries({queryKey:['stats']});qc.invalidateQueries({queryKey:['customers']});qc.invalidateQueries({queryKey:['pets']});toast.success(`Đã xóa dịch vụ và ${data.deleted_appointments} lịch hẹn`);onClose();},
  onError:error=>{toast.error(errorMessage(error));preview.refetch();}
 });
 const ready=!!preview.data && preview.data.active_appointments===0 && preview.data.multi_service_appointments===0 && confirmationName===entry.name && !remove.isPending && !preview.isFetching;
 return <Modal title="Xóa vĩnh viễn dịch vụ" onClose={onClose}>
  <div className="form-stack">
   <p><strong>{entry.name}</strong> sẽ bị xóa vĩnh viễn khỏi PawCare và không thể khôi phục qua giao diện.</p>
   {preview.isLoading?<Loading/>:preview.error?<ErrorNotice message={errorMessage(preview.error)}/>:preview.data&&<>
    <p><strong>{preview.data.appointments} lịch hẹn</strong> sẽ bị xóa, trong đó có <strong>{preview.data.active_appointments} lịch đang chờ/đang xử lý</strong> và <strong>{preview.data.completed_appointments} lịch đã hoàn thành</strong>.</p>
    <p><strong>{preview.data.care_records} hồ sơ chăm sóc liên quan</strong> sẽ được giữ lại, nhưng bỏ liên kết đến lịch hẹn bị xóa. Thống kê lịch hẹn/doanh thu liên quan cũng sẽ thay đổi.</p>
    {(preview.data.active_appointments>0||preview.data.multi_service_appointments>0)&&<p className="form-hint form-hint-error" role="alert">Không thể xóa vĩnh viễn: dịch vụ có {preview.data.active_appointments} lịch đang xử lý hoặc {preview.data.multi_service_appointments} lịch đặt kèm dịch vụ khác. Hãy ngừng cung cấp để giữ dữ liệu khách hàng.</p>}
    <Field label={`Nhập chính xác tên dịch vụ "${entry.name}" để xác nhận`}>
      <input value={confirmationName} onChange={e=>setConfirmationName(e.target.value)} autoComplete="off" placeholder={entry.name}/>
    </Field>
   </>}
   <div className="modal-actions">
    <button type="button" className="button button-secondary" onClick={onClose}>Hủy</button>
    <button type="button" className="button button-primary" disabled={!ready} onClick={()=>remove.mutate()}>Xóa dịch vụ và tất cả lịch hẹn</button>
   </div>
  </div>
 </Modal>;
}
