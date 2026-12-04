/**
 * NOTE SỬA - DÙNG CHUNG | API ĐĂNG NHẬP VÀ TÀI KHOẢN
 * - Tìm đăng ký, đăng nhập, phiên hiện tại, đăng xuất, hồ sơ và đổi mật khẩu theo route. Frontend: AuthPage.tsx, Profile.tsx, lib/auth.tsx. Không đổi mật khẩu mặc định hay bỏ mã băm/kiểm tra phiên.
 * Điểm tìm nhanh trong file (method và path): POST /register | POST /login | POST /logout | GET /me | PATCH /profile | PATCH /password.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Router} from 'express';
import {z} from 'zod';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import {exec,rows} from '../lib/db.js';
import {asyncRoute,HttpError,parse} from '../lib/http.js';
import {createSession,clearSession,revokeSession,requireAuth} from '../lib/auth.js';
const router=Router();
const loginLimit=rateLimit({windowMs:15*60*1000,limit:12,standardHeaders:'draft-7',legacyHeaders:false,message:{message:'Đăng nhập quá nhiều lần. Vui lòng thử lại sau.'}});
const registerLimit=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-7',legacyHeaders:false,message:{message:'Vui lòng thử đăng ký lại sau.'}});
router.use('/login',loginLimit);
router.use('/register',registerLimit);
const credentials=z.object({email:z.string().email().max(190).transform(v=>v.toLowerCase().trim()),password:z.string().min(8).max(100)});
const fullName=z.string().trim().min(2).max(120).regex(/^[\p{L}\p{M}]+(?: +[\p{L}\p{M}]+)*$/u,'Họ tên chỉ gồm chữ và khoảng trắng');
const phone=z.string().trim().refine(v=>v===''||/^0[35789]\d{8}$/.test(v),'Số di động Việt Nam phải gồm 10 chữ số');
const registration=credentials.extend({full_name:fullName,phone:phone.optional()});
async function startingOrganization(){
 return (await rows<any>('SELECT id FROM organizations WHERE is_active=TRUE ORDER BY id LIMIT 1'))[0]?.id??null;
}
async function currentUser(userId:number,organizationId:number|null){
 const [u]=await rows<any>(`SELECT u.id,u.full_name,u.email,u.phone,u.address,
  u.role AS role,
  o.id AS organization_id,o.name AS organization_name
  FROM users u LEFT JOIN organizations o ON o.id=? AND o.is_active=TRUE
  
  WHERE u.id=? AND u.is_active=TRUE`,[organizationId,userId]);return u;
}
router.post('/register',asyncRoute(async(req,res)=>{
 const d=parse(registration,req.body);
 const hash=await bcrypt.hash(d.password,12);
 const result=await exec('INSERT INTO users(full_name,email,password_hash,phone,role) VALUES(?,?,?,?,?)',[d.full_name,d.email,hash,d.phone||null,'customer']);
 const org=await startingOrganization();
 await createSession(res,result.insertId,org);
 res.status(201).json({message:'Đăng ký thành công',user:await currentUser(result.insertId,org)});
}));
router.post('/login',asyncRoute(async(req,res)=>{
 const d=parse(credentials,req.body);
 const [u]=await rows<any>('SELECT id,password_hash,is_active,role FROM users WHERE email=? LIMIT 1',[d.email]);
 if(!u||!u.is_active||!(await bcrypt.compare(d.password,u.password_hash)))throw new HttpError(401,'Email hoặc mật khẩu không chính xác');
 const org=await startingOrganization();
 await createSession(res,u.id,org);
 res.json({user:await currentUser(u.id,org)});
}));
router.post('/logout',asyncRoute(async(req,res)=>{await revokeSession(req);clearSession(res);res.json({message:'Đã đăng xuất'});}));
router.get('/me',requireAuth,(req,res)=>res.json({user:req.user}));
router.patch('/profile',requireAuth,asyncRoute(async(req,res)=>{
 const d=parse(z.object({full_name:fullName,phone:phone.nullable().optional(),address:z.string().max(255).nullable().optional()}),req.body);
 await exec('UPDATE users SET full_name=?,phone=?,address=? WHERE id=?',[d.full_name,d.phone??null,d.address??null,req.user!.id]);
 res.json({user:await currentUser(req.user!.id,req.user!.organization_id)});
}));
router.patch('/password',requireAuth,asyncRoute(async(req,res)=>{
 const d=parse(z.object({current_password:z.string(),new_password:z.string().min(8).max(100)}),req.body);
 const [u]=await rows<any>('SELECT password_hash FROM users WHERE id=?',[req.user!.id]);
 if(!await bcrypt.compare(d.current_password,u.password_hash))throw new HttpError(400,'Mật khẩu hiện tại không đúng');
 await exec('UPDATE users SET password_hash=? WHERE id=?',[await bcrypt.hash(d.new_password,12),req.user!.id]);
 await exec('DELETE FROM sessions WHERE user_id=?',[req.user!.id]);clearSession(res);res.json({message:'Đổi mật khẩu thành công. Vui lòng đăng nhập lại.'});
}));
export default router;
