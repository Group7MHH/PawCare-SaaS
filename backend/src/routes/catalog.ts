/**
 * NOTE SỬA - ADMIN/CUSTOMER | API DANH MỤC DỊCH VỤ VÀ STAFF
 * - Tìm route danh sách, thêm/sửa/ngừng cung cấp dịch vụ, xem tác động trước khi xóa và xóa vĩnh viễn. Dữ liệu UI: ServiceEditor, ServiceDeleteDialog, ServiceCards, Catalog.tsx.
 * - Quy tắc giá/thời lượng và bảo toàn dữ liệu phải đồng bộ backend/frontend; không chạy thao tác xóa để demo nếu chưa kiểm tra tác động.
 * Điểm tìm nhanh trong file (method và path): GET /services | POST /services | PATCH /services/:id | DELETE /services/:id | GET /services/:id/delete-preview | POST /services/:id/permanent-delete | GET /staff | PATCH /staff/:id | DELETE /staff/:id.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Router} from 'express';
import {z} from 'zod';
import {rows,exec,transaction} from '../lib/db.js';
import {asyncRoute,HttpError,idParam,parse} from '../lib/http.js';
import {orgId,requireAuth,requireOrganization,requireRole} from '../lib/auth.js';
export const router=Router();router.use(requireAuth,requireOrganization);
const serviceSchema=z.object({name:z.string().trim().min(2).max(120),category:z.string().trim().min(2).max(80),description:z.string().max(3000).nullable().optional(),duration_minutes:z.coerce.number().int().min(30).max(480).refine(v=>v%30===0),price:z.coerce.number().min(0).max(999999999),is_active:z.boolean().optional()});
router.get('/services',asyncRoute(async(req,res)=>{
 const customer=req.user!.role==='customer';const org=orgId(req);
 res.json({items:await rows(`SELECT * FROM services WHERE organization_id=? ${customer?'AND is_active=TRUE':''} ORDER BY is_active DESC,id DESC`,[org])});
}));
router.post('/services',requireRole('admin'),asyncRoute(async(req,res)=>{
 const d=parse(serviceSchema,req.body);const r=await exec('INSERT INTO services(organization_id,name,category,description,duration_minutes,price,is_active) VALUES(?,?,?,?,?,?,?)',[orgId(req),d.name,d.category,d.description||null,d.duration_minutes,d.price,d.is_active??true]);res.status(201).json({id:r.insertId});
}));
router.patch('/services/:id',requireRole('admin'),asyncRoute(async(req,res)=>{
 const d=parse(serviceSchema.partial(),req.body);if(!Object.keys(d).length)throw new HttpError(422,'Thiếu dữ liệu');const keys=Object.keys(d);
 const r=await exec(`UPDATE services SET ${keys.map(k=>`${k}=?`).join(',')} WHERE id=? AND organization_id=?`,[...keys.map(k=>(d as any)[k]),idParam(req.params.id),orgId(req)]);
 if(!r.affectedRows)throw new HttpError(404,'Không có dịch vụ');res.json({message:'Đã cập nhật'});
}));
router.delete('/services/:id',requireRole('admin'),asyncRoute(async(req,res)=>{
 const r=await exec('UPDATE services SET is_active=FALSE WHERE id=? AND organization_id=?',[idParam(req.params.id),orgId(req)]);
 if(!r.affectedRows)throw new HttpError(404,'Không có dịch vụ');res.json({message:'Đã ngừng cung cấp dịch vụ'});
}));

/**
 * Permanent deletion is intentionally separate from the existing soft-delete.
 * Only an Admin who has reviewed the current impact and types the service name
 * can remove the service and all associated appointments.
 * Care records survive, but their deleted appointment references are cleared.
 */
router.get('/services/:id/delete-preview',requireRole('admin'),asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id);
 const [service]=await rows<{id:number;name:string}>('SELECT id,name FROM services WHERE id=? AND organization_id=?',[id,orgId(req)]);
 if(!service)throw new HttpError(404,'Không tìm thấy dịch vụ');
 const [impact]=await rows<{appointments:number;active_appointments:number;completed_appointments:number;care_records:number}>(`
  SELECT COUNT(*)::int AS appointments,
         COUNT(*) FILTER (WHERE status IN ('pending','confirmed','in_progress'))::int AS active_appointments,
         COUNT(*) FILTER (WHERE status='completed')::int AS completed_appointments,
         (SELECT COUNT(*)::int FROM care_records cr JOIN appointments a ON cr.appointment_id=a.id
          JOIN appointment_services aps ON aps.appointment_id=a.id
          WHERE aps.service_id=? AND a.organization_id=?) AS care_records
  FROM appointments WHERE id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?) AND organization_id=?`,[id,orgId(req),id,orgId(req)]);
 const [bundled]=await rows<{total:number}>(`
  SELECT COUNT(*)::int AS total FROM appointments a
  WHERE a.organization_id=? AND a.id IN
    (SELECT appointment_id FROM appointment_services WHERE service_id=?)
    AND (SELECT COUNT(*) FROM appointment_services aps WHERE aps.appointment_id=a.id)>1`,
  [orgId(req),id]);
 res.json({service_id:id,service_name:service.name,...impact,multi_service_appointments:bundled.total});
}));
router.post('/services/:id/permanent-delete',requireRole('admin'),asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id);
 const payload=parse(z.object({
  confirmation_name:z.string().min(1).max(120),
  expected_appointments:z.number().int().nonnegative()
 }).strict(),req.body);
 const result=await transaction(async db=>{
  const [service]=await rows<{id:number;name:string}>('SELECT id,name FROM services WHERE id=? AND organization_id=? FOR UPDATE',[id,orgId(req)],db);
  if(!service)throw new HttpError(404,'Dịch vụ đã bị xóa hoặc không tồn tại');
  if(payload.confirmation_name!==service.name)throw new HttpError(422,'Tên dịch vụ xác nhận không chính xác');
  // FOR UPDATE on the service serializes with booking's FOR SHARE service lock.
  const [count]=await rows<{total:number}>('SELECT COUNT(*)::int AS total FROM appointments WHERE id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?) AND organization_id=?',[id,orgId(req)],db);
  if(count.total!==payload.expected_appointments)throw new HttpError(409,'Số lịch hẹn đã thay đổi. Hãy tải lại thông tin và xác nhận lần nữa');
  const [unsafe]=await rows<{bundled:number;active:number}>(`
    SELECT COUNT(*) FILTER (WHERE
      (SELECT COUNT(*) FROM appointment_services aps WHERE aps.appointment_id=a.id)>1)::int AS bundled,
      COUNT(*) FILTER (WHERE a.status IN ('pending','confirmed','in_progress'))::int AS active
    FROM appointments a WHERE a.organization_id=?
      AND a.id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?)`,
    [orgId(req),id],db);
  if(unsafe.bundled>0)throw new HttpError(409,
    'Dịch vụ thuộc lịch gồm nhiều dịch vụ. Hãy ngừng cung cấp thay vì xóa để giữ lịch hẹn và doanh thu của dịch vụ khác.');
  if(unsafe.active>0)throw new HttpError(409,
    'Dịch vụ đang có lịch chưa hoàn thành. Hãy xử lý các lịch này hoặc ngừng cung cấp dịch vụ.');
  // Financial receipts are never silently erased when a paid booking is hard-deleted.
  const [financial]=await rows<{total:number}>(`SELECT COUNT(*)::int AS total FROM payments
   WHERE appointment_id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?)
   AND organization_id=? AND status IN ('paid','refund_required','refunded','pending_review')`,[id,orgId(req)],db);
  if(financial.total>0)throw new HttpError(409,'Dịch vụ có giao dịch cần lưu giữ hoặc đối soát. Không thể xóa vĩnh viễn lịch hẹn có chứng từ thanh toán.');
  // Keep pet care notes/results; they no longer point to deleted appointments.
  await exec('UPDATE care_records SET appointment_id=NULL WHERE appointment_id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?)',[id],db);
  const removed=await exec('DELETE FROM appointments WHERE id IN (SELECT appointment_id FROM appointment_services WHERE service_id=?) AND organization_id=?',[id,orgId(req)],db);
  if(removed.affectedRows!==count.total)throw new HttpError(409,'Lịch hẹn đã thay đổi, hãy thực hiện lại');
  await exec('DELETE FROM services WHERE id=? AND organization_id=?',[id,orgId(req)],db);
  await exec('INSERT INTO role_audit_logs(actor_id,organization_id,action,details) VALUES(?,?,?,?::jsonb)',[
   req.user!.id,orgId(req),'service.permanently_delete',
   JSON.stringify({service_id:id,service_name:service.name,appointments_deleted:removed.affectedRows})
  ],db);
  return {deleted_appointments:removed.affectedRows};
 });
 res.json({message:'Đã xóa vĩnh viễn dịch vụ và tất cả lịch hẹn liên quan',...result});
}));
router.get('/staff',asyncRoute(async(req,res)=>{
 const internal=req.user!.role!=='customer';
 const items=await rows<any>(`SELECT u.id,u.full_name,${internal?'u.email,u.phone,':''} m.is_active,p.specialty,p.bio,
  ${internal?"(SELECT COUNT(*) FROM appointments a WHERE a.staff_id=u.id AND a.organization_id=m.organization_id AND a.status NOT IN('cancelled','completed'))":'0'} AS active_appointments
  FROM organization_members m JOIN users u ON u.id=m.user_id LEFT JOIN organization_staff_profiles p ON p.user_id=u.id AND p.organization_id=m.organization_id
  WHERE m.organization_id=? AND m.role='staff' AND u.role='staff' AND u.is_active=TRUE ${internal?'':'AND m.is_active=TRUE'} ORDER BY m.is_active DESC,u.full_name`,[orgId(req)]);
 res.json({items});
}));
router.patch('/staff/:id',requireRole('admin'),asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id),d=parse(z.object({specialty:z.string().max(160).nullable().optional(),bio:z.string().max(500).nullable().optional(),is_active:z.boolean().optional()}),req.body);
 if(!Object.keys(d).length)throw new HttpError(422,'Thiếu dữ liệu');
 if(!(await rows('SELECT user_id FROM organization_members WHERE organization_id=? AND user_id=? AND role=?',[orgId(req),id,'staff'])).length)throw new HttpError(404,'Không có nhân viên');
 await transaction(async db=>{
  // Global name/email/password belong to the account holder and are NOT editable by a store admin.
  if(d.is_active===false){
   const [busy]=await rows<any>("SELECT COUNT(*) AS count FROM appointments WHERE staff_id=? AND status IN ('pending','confirmed','in_progress')",[id],db);
   if(Number(busy.count)>0)throw new HttpError(409,'Hãy điều phối lịch của Staff trước khi khóa');
  }
  if(d.is_active!==undefined){
   await exec('UPDATE organization_members SET is_active=? WHERE organization_id=? AND user_id=?',[d.is_active,orgId(req),id],db);
   await exec('UPDATE users SET is_active=? WHERE id=?',[d.is_active,id],db);
  }
  if(d.specialty!==undefined||d.bio!==undefined)await exec(`INSERT INTO organization_staff_profiles(organization_id,user_id,specialty,bio) VALUES(?,?,?,?) ON CONFLICT(organization_id,user_id) DO UPDATE SET specialty=CASE WHEN ? THEN EXCLUDED.specialty ELSE organization_staff_profiles.specialty END,bio=CASE WHEN ? THEN EXCLUDED.bio ELSE organization_staff_profiles.bio END`,[orgId(req),id,d.specialty??null,d.bio??null,d.specialty!==undefined,d.bio!==undefined],db);
  await exec('INSERT INTO role_audit_logs(actor_id,organization_id,target_user_id,action,details) VALUES(?,?,?,?,?::jsonb)',[req.user!.id,orgId(req),id,'staff.update',JSON.stringify(d)],db);
 });res.json({message:'Đã cập nhật nhân viên trong cửa hàng'});
}));
router.delete('/staff/:id',requireRole('admin'),asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id);
 await transaction(async db=>{
  const [staff]=await rows<any>("SELECT user_id FROM organization_members WHERE organization_id=? AND user_id=? AND role='staff' FOR UPDATE",[orgId(req),id],db);
  if(!staff)throw new HttpError(404,'Không có nhân viên');
  const [busy]=await rows<any>("SELECT COUNT(*) AS count FROM appointments WHERE staff_id=? AND status IN ('pending','confirmed','in_progress')",[id],db);
  if(Number(busy.count)>0)throw new HttpError(409,'Hãy điều phối lịch của Staff trước khi khóa');
  await exec('UPDATE organization_members SET is_active=FALSE WHERE organization_id=? AND user_id=?',[orgId(req),id],db);
  await exec('UPDATE users SET is_active=FALSE WHERE id=?',[id],db);
  await exec('INSERT INTO role_audit_logs(actor_id,organization_id,target_user_id,action) VALUES(?,?,?,?)',[req.user!.id,orgId(req),id,'staff.deactivate'],db);
 });
 res.json({message:'Đã vô hiệu hóa nhân viên'});
}));
export default router;
