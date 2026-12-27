import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {randomBytes} from 'node:crypto';

test('Admin grants Staff to an existing Customer, preserves data and reactivates membership',
 {skip:!process.env.TEST_DATABASE_URL},async()=>{
 const url=new URL(process.env.TEST_DATABASE_URL);
 assert.match(decodeURIComponent(url.pathname),/test/i);
 assert.notEqual(process.env.TEST_DATABASE_URL,process.env.DATABASE_URL);
 const {default:pg}=await import('pg');
 const schema='pawcare_promotion_'+process.pid+'_'+Date.now();
 const admin=new pg.Client({connectionString:process.env.TEST_DATABASE_URL});
 await admin.connect();
 const previousDatabaseUrl=process.env.DATABASE_URL;
 try{
  await admin.query('CREATE SCHEMA "'+schema+'"');
  const routeUrl=new URL(process.env.TEST_DATABASE_URL);
  routeUrl.searchParams.set('options','-c search_path='+schema+' -c timezone=UTC');
  process.env.DATABASE_URL=routeUrl.toString();
  const db=new pg.Client({connectionString:routeUrl.toString()});
  await db.connect();
  try{
   const folder=new URL('../database/',import.meta.url);
   for(const name of readdirSync(folder).filter(name=>/^\d+.*\.sql$/.test(name)).sort()){
    const sql=readFileSync(new URL(name,folder),'utf8');
    if(sql.trim())await db.query(sql);
   }
   const {pool}=await import('../backend/dist/lib/db.js');
   try{
    const {default:express}=await import('express');
    const {default:request}=await import('supertest');
    const {default:cookieParser}=await import('cookie-parser');
    const {default:bcrypt}=await import('bcryptjs');
    const {optionalAuth,hashToken}=await import('../backend/dist/lib/auth.js');
    const {handleError}=await import('../backend/dist/lib/http.js');
    const {default:accounts}=await import('../backend/dist/routes/accounts.js');
    const {default:catalog}=await import('../backend/dist/routes/catalog.js');
    const {default:organizations}=await import('../backend/dist/routes/organizations.js');
    const {default:auth}=await import('../backend/dist/routes/auth.js');
    const app=express();
    app.use(express.json(),cookieParser(),optionalAuth);
    app.use('/auth',auth);
    app.use(catalog,organizations,accounts);
    app.use(handleError);
    const org=(await db.query('SELECT id FROM organizations LIMIT 1')).rows[0].id;
    const password='test-admin-password';
    const passwordHash=await bcrypt.hash(password,4);
    const createUser=async(name,role,isActive=true)=>(await db.query(
     'INSERT INTO users(full_name,email,password_hash,role,is_active) VALUES($1,$2,$3,$4,$5) RETURNING id',
     [name,name+'@example.test',passwordHash,role,isActive])).rows[0].id;
    const adminId=await createUser('admin','admin');
    const target=await createUser('customer','customer');
    const otherAdmin=await createUser('otheradmin','admin');
    const inactive=await createUser('inactive','customer',false);
    const pet=(await db.query("INSERT INTO pets(owner_id,name,species) VALUES($1,'Buddy','dog') RETURNING id",[target])).rows[0].id;
    const session=async(id)=>{
     const token=randomBytes(32).toString('hex');
     await db.query("INSERT INTO sessions(user_id,token_hash,expires_at,organization_id) VALUES($1,$2,now()+interval '1 day',$3)",[id,hashToken(token),org]);
     return 'pawcare_session='+token;
    };
    const adminCookie=await session(adminId),customerCookie=await session(target);
    const setRole=(id,role,cookie=adminCookie,adminPassword=password)=>request(app)
     .patch('/accounts/'+id+'/role').set('Cookie',cookie).send({role,admin_password:adminPassword});

    assert.equal((await request(app).patch('/accounts/'+target+'/role').send({role:'staff',admin_password:password})).status,401);
    assert.equal((await setRole(target,'staff',customerCookie)).status,403);
    assert.equal((await setRole(target,'staff',adminCookie,'wrong-password')).status,403);
    assert.equal((await setRole(target,'admin')).status,422);
    assert.equal((await setRole(adminId,'staff')).status,403);
    assert.equal((await setRole(otherAdmin,'staff')).status,403);
    assert.equal((await setRole(inactive,'staff')).status,409);
    assert.equal((await db.query('SELECT role FROM users WHERE id=$1',[target])).rows[0].role,'customer');

    assert.equal((await setRole(target,'staff')).status,200);
    assert.deepEqual((await db.query('SELECT role,is_active FROM organization_members WHERE organization_id=$1 AND user_id=$2',[org,target])).rows,[{role:'staff',is_active:true}]);
    const updated=(await db.query('SELECT role,password_hash,email FROM users WHERE id=$1',[target])).rows[0];
    assert.deepEqual(updated,{role:'staff',password_hash:passwordHash,email:'customer@example.test'});
    assert.equal((await db.query('SELECT owner_id FROM pets WHERE id=$1',[pet])).rows[0].owner_id,target);
    assert.equal((await request(app).get('/auth/me').set('Cookie',customerCookie)).status,401);
    const login=await request(app).post('/auth/login').send({email:'customer@example.test',password});
    assert.equal(login.status,200);
    assert.equal(login.body.user.role,'staff');
    const staffCookie=login.headers['set-cookie'][0].split(';')[0];
    const staffList=await request(app).get('/staff').set('Cookie',adminCookie);
    assert.equal(staffList.status,200);
    assert.ok(staffList.body.items.some(item=>item.id===target));
    const team=await request(app).get('/organizations/'+org+'/members').set('Cookie',adminCookie);
    assert.equal(team.status,200);
    assert.ok(team.body.items.some(item=>item.user_id===target&&item.role==='staff'));
    assert.equal((await setRole(inactive,'staff',staffCookie)).status,403);
    assert.equal((await setRole(target,'staff')).status,409);
    const audit=(await db.query("SELECT details FROM role_audit_logs WHERE target_user_id=$1 AND action='account.role.changed'",[target])).rows[0].details;
    assert.deepEqual(audit,{from:'customer',to:'staff',sessions_revoked:true});

    await db.query('INSERT INTO organization_staff_profiles(organization_id,user_id,specialty) VALUES($1,$2,$3)',[org,target,'Spa']);
    assert.equal((await setRole(target,'customer')).status,200);
    assert.equal((await request(app).get('/auth/me').set('Cookie',staffCookie)).status,401);
    assert.equal((await db.query('SELECT is_active FROM organization_members WHERE organization_id=$1 AND user_id=$2',[org,target])).rows[0].is_active,false);
    assert.equal((await setRole(target,'staff')).status,200);
    assert.deepEqual((await db.query('SELECT role,is_active FROM organization_members WHERE organization_id=$1 AND user_id=$2',[org,target])).rows,[{role:'staff',is_active:true}]);
    assert.equal((await db.query('SELECT specialty FROM organization_staff_profiles WHERE organization_id=$1 AND user_id=$2',[org,target])).rows[0].specialty,'Spa');
   }finally{await pool.end();}
  }finally{await db.end();}
 }finally{
  if(previousDatabaseUrl===undefined)delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL=previousDatabaseUrl;
  await admin.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE');
  await admin.end();
 }
});
