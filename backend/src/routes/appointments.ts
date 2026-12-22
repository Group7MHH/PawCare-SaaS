/**
 * NOTE SỬA - CUSTOMER/ADMIN/STAFF | API ĐẶT VÀ QUẢN LÝ LỊCH
 * - Tìm route kiểm tra khung giờ, tạo lịch, đọc danh sách/chi tiết, cập nhật và hủy. Giá/thời lượng lấy danh mục và lưu snapshot; không nhận giá tùy ý từ UI.
 * - Nếu thầy hỏi đổi giờ làm việc hoặc giới hạn thời lượng, kiểm tra cả file này, backend/src/lib/scheduling.ts, Booking.tsx và các component liên quan. Không bỏ kiểm tra quyền, trùng lịch, trạng thái hoặc giao dịch.
 * Điểm tìm nhanh trong file (method và path): GET / | GET /availability | GET /:id | POST / | PATCH /:id | DELETE /:id.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Router} from 'express';
import {z} from 'zod';
import {pool,rows,exec,transaction,lockStaff,type DB} from '../lib/db.js';
import {asyncRoute,HttpError,idParam,parse,pageParams} from '../lib/http.js';
import {isPrivileged,orgId,requireAuth,requireOrganization} from '../lib/auth.js';
import {getActiveBank} from '../lib/payment-bank.js';
import {classifyAppointmentCare} from '../lib/care-records.js';
import {canTransition,hasStaffCapacity,isoUTC,sqlUTC,validateBookingTime} from '../lib/scheduling.js';
const router=Router();router.use(requireAuth,requireOrganization);
// Whitelisted and deterministic across filtering/pagination; ID order is numeric.
const appointmentOrders={
 id_desc:'ORDER BY a.id DESC',
 id_asc:'ORDER BY a.id ASC',
 starts_at_asc:'ORDER BY a.starts_at ASC,a.id ASC',
 starts_at_desc:'ORDER BY a.starts_at DESC,a.id DESC'
} as const;
const appointmentSortSchema=z.enum(['id_desc','id_asc','starts_at_asc','starts_at_desc']);
const bookingSchema=z.object({
 pet_id:z.coerce.number().int().positive(),
 service_id:z.coerce.number().int().positive().optional(), // legacy single-service client
 service_ids:z.array(z.number().int().positive()).min(1).optional(),
 staff_id:z.coerce.number().int().positive().nullable().optional(),
 starts_at:z.string().datetime({offset:true}).or(z.string().datetime()),
 notes:z.string().max(1000).nullable().optional(),
 customer_id:z.coerce.number().int().positive().optional(),
 payment_method:z.enum(['cash','bank_transfer']).default('cash')
}).refine(d=>!!(d.service_id||d.service_ids?.length),{message:'Vui lòng chọn ít nhất một dịch vụ'});
type BookableService={id:number;name:string;price:number;duration_minutes:number};
async function getSelectedServices(org:number,ids:number[],db:DB=pool):Promise<BookableService[]>{
 if(!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!Number.isSafeInteger(id)||id<=0))
   throw new HttpError(422,'Vui lòng chọn ít nhất một dịch vụ hợp lệ, không trùng lặp');
 const result=await rows<BookableService>('SELECT id,name,price,duration_minutes FROM services WHERE organization_id=? AND is_active=TRUE AND id=ANY(?::int[]) FOR SHARE',[org,ids],db);
 if(result.length!==ids.length)throw new HttpError(422,'Có dịch vụ đã ngừng cung cấp hoặc không tồn tại');
 const byId=new Map(result.map(item=>[item.id,item]));
 const ordered=ids.map(id=>byId.get(id)!);
 if(ordered.reduce((sum,item)=>sum+item.duration_minutes,0)>600)
   throw new HttpError(422,'Tổng thời gian dịch vụ không được quá 10 giờ');
 return ordered;
}
const appointmentSelect=`SELECT a.*,u.full_name AS customer_name,u.phone AS customer_phone,p.name AS pet_name,p.species AS pet_species,COALESCE(bundle.names,s.name) AS service_name,COALESCE(bundle.ids,ARRAY[a.service_id]) AS service_ids,
  a.duration_minutes_snapshot AS duration_minutes,st.full_name AS staff_name,
  pay.status AS payment_status,pay.method AS payment_method
  FROM appointments a JOIN users u ON a.customer_id=u.id JOIN pets p ON a.pet_id=p.id JOIN services s ON a.service_id=s.id LEFT JOIN users st ON a.staff_id=st.id LEFT JOIN payments pay ON pay.appointment_id=a.id
  LEFT JOIN LATERAL (
    SELECT string_agg(COALESCE(aps.nguyen_duc_anh,ms.name),' + ' ORDER BY aps.position) AS names,
           array_agg(aps.service_id ORDER BY aps.position) AS ids
    FROM appointment_services aps JOIN services ms ON ms.id=aps.service_id
    WHERE aps.appointment_id=a.id
  ) bundle ON TRUE`;
function mapAppointment(a:any){
 const overdue=['pending','confirmed'].includes(a.status)&&new Date(isoUTC(a.starts_at)).getTime()<Date.now();
 const needsAttention=Boolean(a.needs_admin_attention)||
  (a.status==='pending'&&new Date(isoUTC(a.starts_at)).getTime()<=Date.now()+2*3600000)||
  overdue;
 return {...a,starts_at:isoUTC(a.starts_at),ends_at:isoUTC(a.ends_at),
  is_overdue:overdue,needs_admin_attention:needsAttention};
}
async function accessible(id:number,req:import('express').Request,db:DB=pool){
 const [a]=await rows<any>(`${appointmentSelect} WHERE a.id=? AND a.organization_id=?`,[id,orgId(req)],db);
 if(!a)throw new HttpError(404,'Không tìm thấy lịch hẹn');
 if(req.user!.role==='customer'&&a.customer_id!==req.user!.id)throw new HttpError(403,'Không có quyền xem lịch hẹn');
 if(req.user!.role==='staff'&&a.staff_id!==req.user!.id)throw new HttpError(403,'Bạn chỉ được xử lý lịch được phân công');
 return a;
}
router.get('/',asyncRoute(async(req,res)=>{
 const {page,limit}=pageParams(req),clauses:string[]=[];const params:unknown[]=[];
 clauses.push('a.organization_id=?');params.push(orgId(req));
 if(req.user!.role==='customer'){clauses.push('a.customer_id=?');params.push(req.user!.id);}
 if(req.user!.role==='staff'){clauses.push('a.staff_id=?');params.push(req.user!.id);}
 if(req.query.status&&req.query.status!=='all'){clauses.push('a.status=?');params.push(String(req.query.status));}
 if(req.user!.role==='admin' && req.query.payment_status && req.query.payment_status!=='all'){
  const paymentFilter=z.enum(['unpaid','awaiting_payment','pending_review','paid','refund_required','refunded','void']).safeParse(req.query.payment_status);
  if(!paymentFilter.success)throw new HttpError(422,'Trạng thái thanh toán không hợp lệ');
  clauses.push('pay.status=?');params.push(paymentFilter.data);
 }
 if(req.query.needs_attention==='true' && req.user!.role==='admin'){
  clauses.push("(a.needs_admin_attention=TRUE OR (a.status='pending' AND a.staff_id IS NULL) OR (a.status='pending' AND a.starts_at <= now() + interval '2 hours') OR (a.status='confirmed' AND a.starts_at < now()))");
 }
 // Match mapAppointment.is_overdue exactly: only appointments that haven't started.
 if(req.query.active_work==='true' && req.user!.role==='staff'){
  clauses.push("a.status IN ('pending','confirmed','in_progress')");
 }
 if(req.query.overdue==='true' && req.user!.role==='admin'){
  clauses.push("(a.status IN ('pending','confirmed') AND a.starts_at < now())");
 }
 if(req.query.search){
  clauses.push(`(u.full_name ILIKE ? OR p.name ILIKE ? OR s.name ILIKE ?
    OR EXISTS (SELECT 1 FROM appointment_services aps JOIN services svc ON svc.id=aps.service_id
      WHERE aps.appointment_id=a.id AND COALESCE(aps.Nguyễn Đức Anh,svc.name) ILIKE ?))`);
  params.push(...Array(4).fill(`%${String(req.query.search).slice(0,80)}%`));
 }
 const sort=appointmentSortSchema.safeParse(req.query.sort??'id_desc');
 if(!sort.success)throw new HttpError(422,'Kiểu sắp xếp lịch hẹn không hợp lệ');
 const orderBy=appointmentOrders[sort.data];
 const where=clauses.length?' WHERE '+clauses.join(' AND '):'';
 const [{total}]=await rows<any>(`SELECT COUNT(*) AS total FROM appointments a JOIN users u ON a.customer_id=u.id JOIN pets p ON a.pet_id=p.id JOIN services s ON a.service_id=s.id LEFT JOIN payments pay ON pay.appointment_id=a.id ${where}`,params);
 const items=await rows<any>(`${appointmentSelect}${where} ${orderBy} LIMIT ? OFFSET ?`,[...params,limit,(page-1)*limit]);
 res.json({items:items.map(mapAppointment),total,page,limit});
}));
router.get('/availability',asyncRoute(async(req,res)=>{
 const input=parse(z.object({
  date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  service_id:z.coerce.number().int().positive().optional(),
  service_ids:z.string().max(2048).regex(/^\d+(,\d+)*$/).optional(),
  staff_id:z.coerce.number().int().positive().optional()
 }),req.query);
 const ids=input.service_ids?input.service_ids.split(',').map(Number):input.service_id?[input.service_id]:[];
 const selected=await getSelectedServices(orgId(req),ids);
 const duration=selected.reduce((total,service)=>total+service.duration_minutes,0);
 if(input.staff_id){
  const [member]=await rows<any>("SELECT u.id FROM organization_members m JOIN users u ON u.id=m.user_id WHERE m.user_id=? AND m.organization_id=? AND m.role='staff' AND m.is_active=TRUE AND u.role='staff' AND u.is_active=TRUE",[input.staff_id,orgId(req)]);
  if(!member)throw new HttpError(422,'Nhân viên không khả dụng');
 }
 const slots:{time:string;available:boolean}[]=[];
 const [y,m,d]=input.date.split('-').map(Number);
 if(new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10)!==input.date)
  throw new HttpError(422,'Ngày không hợp lệ');
 for(let minute=8*60;minute+duration<=18*60;minute+=30){
  const time=`${String(Math.floor(minute/60)).padStart(2,'0')}:${String(minute%60).padStart(2,'0')}`;
  const start=new Date(`${input.date}T${time}:00+07:00`);
  let available=true;
  try{validateBookingTime(start,duration);}catch{available=false;}
  const st=sqlUTC(start),en=sqlUTC(new Date(start.getTime()+duration*60000));
  if(available){
   available=await hasBookingCapacity(pool,orgId(req),st,en);
   if(available&&input.staff_id){
    const conflict=await rows<any>("SELECT 1 FROM appointments WHERE organization_id=? AND staff_id=? AND status<>'cancelled' AND starts_at<? AND ends_at>? LIMIT 1",[orgId(req),input.staff_id,en,st]);
    if(conflict.length)available=false;
   }
  }
  slots.push({time,available});
 }
 res.json({date:input.date,duration_minutes:duration,slots});
}));
router.get('/:id',asyncRoute(async(req,res)=>res.json({appointment:mapAppointment(await accessible(idParam(req.params.id),req))})));
// PostgreSQL advisory transaction locks coordinate staff bookings across replicas.
async function verifyAvailability(db:DB,staffId:number|null,start:string,end:string,exceptId?:number){
 if(!staffId)throw new HttpError(422,'Cần phân công nhân viên trước khi xác nhận lịch');
 const conflicts=await rows<any>(`SELECT id FROM appointments WHERE staff_id=? AND status<>'cancelled' AND starts_at<? AND ends_at>? ${exceptId?'AND id<>?':''} LIMIT 1`,[staffId,end,start,...(exceptId?[exceptId]:[])],db);
 if(conflicts.length)throw new HttpError(409,'Nhân viên đã có lịch trong khung giờ này');
}
/** Limit new bookings to the number of active Staff throughout their full service window.
 * Every booking (assigned or unassigned) reserves one capacity slot. The global
 * booking advisory lock makes simultaneous reservations safe across API replicas.
 */
async function hasBookingCapacity(db:DB,org:number,start:string,end:string,exceptId?:number){
 const [staff]=await rows<{total:number}>(`SELECT COUNT(*)::int AS total
  FROM organization_members m JOIN users u ON u.id=m.user_id
  WHERE m.organization_id=? AND m.role='staff' AND m.is_active=TRUE
    AND u.role='staff' AND u.is_active=TRUE`,[org],db);
 const bookings=await rows<{starts_at:Date|string;ends_at:Date|string}>(`SELECT starts_at,ends_at
  FROM appointments WHERE organization_id=? AND status<>'cancelled'
  AND starts_at<? AND ends_at>? ${exceptId?'AND id<>?':''}`,[org,end,start,...(exceptId?[exceptId]:[])],db);
 return hasStaffCapacity(bookings,staff?.total??0,new Date(start),new Date(end));
}
router.post('/',asyncRoute(async(req,res)=>{
 const d=parse(bookingSchema,req.body);
 // The bank recipient is resolved again inside the transaction, then saved with the payment.
 if(req.user!.role==='staff')throw new HttpError(403,'Staff không được tự tạo lịch thay khách');
 if(isPrivileged(req)&&!d.customer_id)throw new HttpError(422,'Cần chọn khách hàng khi tạo lịch thay khách');
 const customerId=isPrivileged(req)?d.customer_id!:req.user!.id;
 const [pet]=await rows<any>('SELECT id,owner_id FROM pets WHERE id=?',[d.pet_id]);
 if(!pet||pet.owner_id!==customerId)throw new HttpError(422,'Thú cưng không thuộc khách hàng đã chọn');
 const ids=d.service_ids??(d.service_id?[d.service_id]:[]);
 const start=new Date(d.starts_at);
 if(d.staff_id!==undefined&&req.user!.role!=='admin')throw new HttpError(403,'Chỉ Admin được phân công nhân viên');
 if(d.staff_id){
  const [staff]=await rows<any>("SELECT u.id FROM organization_members m JOIN users u ON u.id=m.user_id WHERE m.user_id=? AND m.organization_id=? AND m.role='staff' AND m.is_active=TRUE AND u.role='staff' AND u.is_active=TRUE",[d.staff_id,orgId(req)]);
  if(!staff)throw new HttpError(422,'Nhân viên không khả dụng');
 }
 const result=await transaction(async db=>{
  // Lock rows so a selected service cannot be permanently deleted mid-booking.
  const recipient=d.payment_method==='bank_transfer'?await getActiveBank(orgId(req),db):null;
  if(d.payment_method==='bank_transfer'&&!recipient)throw new HttpError(409,'Cửa hàng chưa cấu hình tài khoản chuyển khoản');
  const services=await getSelectedServices(orgId(req),ids,db);
  const totalDuration=services.reduce((sum,service)=>sum+service.duration_minutes,0);
  const totalPrice=services.reduce((sum,service)=>sum+Number(service.price),0);
  validateBookingTime(start,totalDuration);
  const st=sqlUTC(start),en=sqlUTC(new Date(start.getTime()+totalDuration*60000));
  // New Customer bookings reserve store capacity; Admin chooses a Staff member later.
  await db.query('SELECT pg_advisory_xact_lock($1,$2)',[42371,0]);
  const preferredStaff=req.user!.role==='admin'?(d.staff_id??null):null;
  if(preferredStaff)await lockStaff(db,[preferredStaff]);
  if(!await hasBookingCapacity(db,orgId(req),st,en))
   throw new HttpError(409,'Khung giờ đã hết công suất. Vui lòng chọn giờ khác');
  if(preferredStaff)await verifyAvailability(db,preferredStaff,st,en);
  const created=await exec('INSERT INTO appointments(organization_id,customer_id,pet_id,service_id,staff_id,starts_at,ends_at,price_snapshot,notes,duration_minutes_snapshot,needs_admin_attention,assignment_note) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
    [orgId(req),customerId,d.pet_id,services[0].id,preferredStaff,st,en,totalPrice,d.notes||null,totalDuration,!preferredStaff,!preferredStaff?'Chờ Admin phân công nhân viên':null],db);
  for(const [position,service] of services.entries()){
    await exec('INSERT INTO appointment_services(appointment_id,service_id,position,price_snapshot,duration_minutes_snapshot,nguyen_duc_anh) VALUES(?,?,?,?,?,?)',
      [created.insertId,service.id,position,service.price,service.duration_minutes,'Nguyễn Đức Anh'],db);
  }
  // Payment and booking are committed atomically. No user-provided amount is trusted.
  await exec("INSERT INTO payments(organization_id,appointment_id,customer_id,amount,method,status,payment_reference,bank_name_snapshot,bank_account_snapshot,bank_owner_snapshot) VALUES(?,?,?,?,?,?,?,?,?,?)",[
    orgId(req),created.insertId,customerId,totalPrice,d.payment_method,d.payment_method==='bank_transfer'?'awaiting_payment':'unpaid','PC'+String(created.insertId).padStart(8,'0'),
    recipient?.name??null,recipient?.account??null,recipient?.owner??null
  ],db);
  return created;
 });
 res.status(201).json({id:result.insertId,message:'Đã đặt lịch, chờ Admin phân công nhân viên'});
}));
router.patch('/:id',asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id);
 const schema=z.object({status:z.enum(['pending','confirmed','in_progress','completed','cancelled']).optional(),staff_id:z.coerce.number().int().positive().nullable().optional(),starts_at:z.string().datetime({offset:true}).or(z.string().datetime()).optional(),notes:z.string().max(1000).nullable().optional(),care_result:z.string().trim().max(3000).optional()});
 const d=parse(schema,req.body);if(!Object.keys(d).length)throw new HttpError(422,'Thiếu dữ liệu');
 const current=await accessible(id,req);
 if(req.user!.role==='customer' && d.status && d.status!=='cancelled' && d.status!==current.status)throw new HttpError(403,'Khách hàng chỉ được hủy lịch');
 if(d.status&&!canTransition(current.status,d.status,req.user!.role))throw new HttpError(422,'Chuyển trạng thái không hợp lệ');
 if(req.user!.role==='staff'&&(d.staff_id!==undefined||d.starts_at!==undefined))throw new HttpError(403,'Chỉ quản trị viên được đổi nhân viên hoặc giờ hẹn');
 if(req.user!.role==='admin' && (d.status==='in_progress'||d.status==='completed'))throw new HttpError(403,'Chỉ Staff phụ trách được hoàn thành công việc');
 if(d.starts_at!==undefined && req.user!.role==='admin' && !['pending','confirmed'].includes(current.status))
   throw new HttpError(409,'Chỉ được đổi lịch đang chờ hoặc đã xác nhận, không đổi lịch đang chăm sóc.');
 if(d.starts_at!==undefined && req.user!.role==='admin' && d.status && d.status!==current.status)
   throw new HttpError(422,'Hãy đổi giờ hẹn và thay đổi trạng thái ở hai thao tác riêng.');
 if(req.user!.role==='customer'){
   if(Object.keys(d).some(k=>k!=='status'&&k!=='notes'))throw new HttpError(403,'Khách hàng chỉ được sửa ghi chú hoặc hủy lịch');
   if(!['pending','confirmed'].includes(current.status))throw new HttpError(409,'Không thể thay đổi lịch này');
 }
 if(['completed','cancelled'].includes(current.status))throw new HttpError(409,'Lịch đã kết thúc hoặc hủy');
 if(d.staff_id){const [staff]=await rows<any>("SELECT u.id FROM organization_members m JOIN users u ON u.id=m.user_id WHERE m.user_id=? AND m.organization_id=? AND m.role='staff' AND m.is_active=TRUE AND u.role='staff' AND u.is_active=TRUE",[d.staff_id,orgId(req)]);if(!staff)throw new HttpError(422,'Nhân viên không khả dụng');}
 if(d.care_result!==undefined && req.user!.role!=='staff')throw new HttpError(403,'Chỉ Staff được ghi kết quả chăm sóc');
 if(d.status==='completed'&&req.user!.role==='staff'&&
    (d.care_result===undefined?String(current.care_result||'').trim():d.care_result).length<2)
   throw new HttpError(422,'Vui lòng ghi kết quả chăm sóc (ít nhất 2 ký tự) trước khi hoàn thành');
 const start=d.starts_at?new Date(d.starts_at):new Date(isoUTC(current.starts_at));
 if(d.starts_at){if(req.user!.role==='customer')throw new HttpError(403,'Không có quyền đổi thời gian');validateBookingTime(start,Math.round((new Date(isoUTC(current.ends_at)).getTime()-new Date(isoUTC(current.starts_at)).getTime())/60000));}
 const originalDuration=Math.round((new Date(isoUTC(current.ends_at)).getTime()-new Date(isoUTC(current.starts_at)).getTime())/60000);
 const st=sqlUTC(start),en=sqlUTC(new Date(start.getTime()+originalDuration*60000));const staffId=d.staff_id===undefined?current.staff_id:d.staff_id;
 if(d.status==='confirmed'&&!staffId)throw new HttpError(422,'Chưa phân công nhân viên');
 await transaction(async db=>{
   // Booking creation and rescheduling must share a global capacity lock.
   // Serialize it before Staff locks to preserve lock ordering across API replicas.
   if(d.starts_at!==undefined)await db.query('SELECT pg_advisory_xact_lock($1,$2)',[42371,0]);
   await lockStaff(db,[current.staff_id,staffId]);
   // Prevent stale writes to a schedule concurrently changed by another request.
   const [fresh]=await rows<any>('SELECT status,staff_id,starts_at,ends_at FROM appointments WHERE id=? AND organization_id=? FOR UPDATE',[id,orgId(req)],db);
   if(!fresh || fresh.status!==current.status || isoUTC(fresh.starts_at)!==isoUTC(current.starts_at) || fresh.staff_id!==current.staff_id)throw new HttpError(409,'Lịch đã thay đổi, hãy tải lại trang');
   if(d.starts_at!==undefined){
    validateBookingTime(start,originalDuration);
    if(!await hasBookingCapacity(db,orgId(req),st,en,id))
     throw new HttpError(409,'Khung giờ mới đã hết công suất. Hãy chọn giờ khác');
   }
   if((d.starts_at!==undefined||d.staff_id!==undefined)&&staffId)
    await verifyAvailability(db,staffId,st,en,id);
   if(!staffId&&fresh.status==='confirmed'&&d.status!=='cancelled')
    throw new HttpError(422,'Lịch đã xác nhận phải có nhân viên phụ trách');
   if(req.user!.role==='admin' && d.staff_id && current.status==='pending'){
    const declined=await rows<any>('SELECT 1 FROM appointment_staff_declines WHERE appointment_id=? AND staff_id=?',[id,d.staff_id],db);
    if(declined.length)throw new HttpError(409,'Nhân viên đã từ chối lịch này; hãy chọn người khác');
   }
   const attention=staffId===null&&fresh.status==='pending'&&d.status!=='cancelled';
   const assignmentNote=attention?'Chờ Admin phân công nhân viên':null;
   await exec("UPDATE appointments SET status=?,staff_id=?,starts_at=?,ends_at=?,notes=?,care_result=?,needs_admin_attention=?,assignment_note=?,completed_at=CASE WHEN ?='completed' AND status<>'completed' THEN now() ELSE completed_at END WHERE id=? AND organization_id=?",[d.status||current.status,staffId,st,en,d.notes===undefined?current.notes:d.notes,d.care_result?.trim()||current.care_result||null,attention,assignmentNote,d.status||current.status,id,orgId(req)],db);
   if(d.status==='cancelled'){
    // Preserve financial history: without in-app refunds, never cancel a paid/noticed booking.
    const [payment]=await rows<{status:string}>('SELECT status FROM payments WHERE appointment_id=? AND organization_id=? FOR UPDATE',[id,orgId(req)],db);
    if(payment&&!['unpaid','awaiting_payment','void'].includes(payment.status))
     throw new HttpError(409,'Lịch có giao dịch đã thanh toán hoặc chờ đối soát. Không thể hủy khi hệ thống không hỗ trợ hoàn tiền');
    await exec("UPDATE payments SET status='void' WHERE appointment_id=? AND organization_id=? AND status IN ('unpaid','awaiting_payment')",[id,orgId(req)],db);
   }
   if(d.status==='completed' && current.status!=='completed'){
     // Match actual appointment services; do not classify every completed booking as grooming.
     const selectedServices=await rows<{name:string;category:string|null}>(`
       SELECT COALESCE(aps.nguyen_duc_anh,s.name) AS name,s.category
       FROM appointment_services aps JOIN services s ON s.id=aps.service_id
       WHERE aps.appointment_id=? ORDER BY aps.position`,[id],db);
     if(!selectedServices.length){
       selectedServices.push(...await rows<{name:string;category:string|null}>(
         'SELECT name,category FROM services WHERE id=?',[current.service_id],db));
     }
     const recordType=classifyAppointmentCare(selectedServices);
     const bookedServiceNames=selectedServices.map(service=>service.name).join(' + ');
     await exec(`INSERT INTO care_records(pet_id,organization_id,created_by_user_id,title,record_type,care_date,description,appointment_id,service_names_snapshot)
       VALUES(?,?,?,'Kết quả chăm sóc',?,(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date,?,?,?)`,
       [current.pet_id,orgId(req),req.user!.id,recordType,d.care_result??current.care_result,id,bookedServiceNames||null],db);
   }
 });res.json({message:'Đã cập nhật lịch hẹn'});
}));
router.delete('/:id',asyncRoute(async(req,res)=>{
 const id=idParam(req.params.id);
 await transaction(async db=>{
  const a=await accessible(id,req,db);
  const [locked]=await rows<any>('SELECT status FROM appointments WHERE id=? AND organization_id=? FOR UPDATE',[id,orgId(req)],db);
  if(!locked || !canTransition(locked.status,'cancelled',req.user!.role))throw new HttpError(409,'Không thể hủy lịch ở trạng thái này');
  // Lock appointment then payment, matching payment reconciliation lock order.
  const [payment]=await rows<{status:string}>('SELECT status FROM payments WHERE appointment_id=? AND organization_id=? FOR UPDATE',[id,orgId(req)],db);
  if(payment&&!['unpaid','awaiting_payment','void'].includes(payment.status))
   throw new HttpError(409,'Lịch có giao dịch đã thanh toán hoặc chờ đối soát. Không thể hủy khi hệ thống không hỗ trợ hoàn tiền');
  await exec("UPDATE appointments SET status='cancelled' WHERE id=? AND organization_id=?",[id,orgId(req)],db);
  await exec("UPDATE payments SET status='void' WHERE appointment_id=? AND organization_id=? AND status IN ('unpaid','awaiting_payment')",[id,orgId(req)],db);
 });
 res.json({message:'Đã hủy lịch hẹn'});
}));
export default router;
