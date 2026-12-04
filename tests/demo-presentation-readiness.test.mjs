import {readPageSource} from './helpers/read-page-source.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Account list is sorted consistently: Admin, Staff, Customer, then natural number and ID',()=>{
 const api=read('backend/src/routes/accounts.ts');
 assert.ok(api.includes("CASE role WHEN 'admin' THEN 0 WHEN 'staff' THEN 1 ELSE 2 END"));
 assert.ok(api.includes("REGEXP_REPLACE(full_name,'[0-9]+$','')"));
 assert.ok(api.includes("NULLIF(SUBSTRING(full_name FROM '[0-9]+$'),'')::numeric NULLS LAST"));
 assert.ok(api.includes('LOWER(full_name),id ASC LIMIT ? OFFSET ?'));
 assert.ok(api.includes('COUNT(*) AS total'));
 assert.ok(read('frontend/src/pages/Accounts.tsx').includes('Admin → Staff → Customer'));
});

test('Admin appointment list exposes payment status, filtering and readable navigation',()=>{
 const backend=read('backend/src/routes/appointments.ts');
 const page=readPageSource('frontend/src/pages/AdminAppointments.tsx');
 const layout=read('frontend/src/components/Layout.tsx');
 const css=read('frontend/src/workflow-integrity.css');
 assert.ok(backend.includes("req.user!.role==='admin' && req.query.payment_status"));
 assert.ok(backend.includes("clauses.push('pay.status=?')"));
 assert.ok(backend.includes("LEFT JOIN payments pay ON pay.appointment_id=a.id"));
 assert.ok(backend.includes("id_desc:'ORDER BY a.id DESC'"));
 assert.ok(backend.includes("id_asc:'ORDER BY a.id ASC'"));
 assert.ok(backend.includes("starts_at_asc:'ORDER BY a.starts_at ASC,a.id ASC'"));
 assert.ok(backend.includes('const orderBy=appointmentOrders[sort.data]'));
 assert.ok(backend.includes('${appointmentSelect}${where} ${orderBy} LIMIT ? OFFSET ?'));
 assert.ok(page.includes('sort=${sort}'));
 assert.ok(page.includes('value={sort}'));
 assert.ok(readPageSource('frontend/src/pages/MyAppointments.tsx').includes('sort=${sort}'));
 assert.ok(page.includes('Quản lý lịch hẹn và thanh toán'));
  // Hide the secondary payment filter; payment state remains on each appointment.
  assert.ok(!page.includes('pc-pay-filter-bar'));
  assert.ok(!page.includes('setPaymentStatus('));
  assert.ok(page.includes('className="filter-tabs"'));
  assert.ok(page.includes('<PaymentPanel key={selected.id} appointmentId={selected.id} admin/>'));
 assert.ok(page.includes('<th>THANH TOÁN</th>'));
 assert.ok(page.includes("paid:'Đã thanh toán'"));
 assert.ok(page.includes("unpaid:'Chưa thanh toán'"));
 assert.ok(layout.includes("title:'Lịch & thanh toán'"));
 assert.ok(css.includes('.nb-app .nb-nav-link .nb-link-index{display:none}'));
 assert.ok(css.includes('text-overflow:ellipsis'));
 assert.ok(css.includes('white-space:nowrap;overflow-wrap:normal;word-break:normal'));
});

test('Production code does not expose any destructive demo reset tool',()=>{
 const fs=readFileSync(new URL('../package.json',import.meta.url),'utf8');
 const migrator=read('backend/src/migrate.ts');
 const workflow=read('.github/workflows/ci.yml');
 assert.ok(!fs.includes('reset-demo-data'));
 assert.ok(!migrator.includes('reset-demo-data'));
 assert.ok(!workflow.includes('reset-demo-data'));
});
