import {readPageSource} from './helpers/read-page-source.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('Notebook sidebar preserves role navigation and accessible logout',()=>{
 const layout=read('frontend/src/components/Layout.tsx');
 for(const item of ['customerLinks','staffLinks','adminLinks','adminOnlyLinks','user.role===\'admin\'','user.role===\'staff\'','NavLink','logout().catch'])assert.ok(layout.includes(item),item);
 for(const item of ['aria-expanded','aria-controls','aria-label="Mở mục lục"','Escape','aria-label="Thanh điều hướng PawCare"'])assert.ok(layout.includes(item),item);
 assert.doesNotMatch(layout,/pawcare:notebook-collapsed|nb-collapsed|nb-collapse-toggle|<Menu/);
});
test('Customer dashboard uses direct actions without duplicated pet or appointment widgets',()=>{
 const page=readPageSource('frontend/src/pages/Overview.tsx');
 for(const token of ['nb-customer-cover','pc-home-shortcuts','pc-home-shortcut','/my-appointments','/book','/pets','/payments','/services'])assert.ok(page.includes(token),token);
 for(const unused of ['nb-pet-album','nb-appointment-section','nb-journey','nb-ticket','nb-timeline',"api<{items:Pet[]}>('/pets')","api<Stats>('/dashboard')"])assert.ok(!page.includes(unused),unused);
 assert.doesNotMatch(page,/mũi tiêm cần nhắc lại|ngày tiêm giả|khách hàng mẫu/);
});
test('Staff dashboard shows only work assigned by Admin',()=>{
 const page=readPageSource('frontend/src/pages/StaffDashboard.tsx');
 assert.ok(page.includes('/appointments?active_work=true'));
 assert.ok(page.includes("queryKey:['staff-work']"));
 assert.ok(page.includes('Lịch Admin đã giao'));
 assert.ok(page.includes('nb-staff-schedule'));
 assert.ok(!page.includes('/appointments?pool=true'));
 assert.ok(!page.includes("queryKey:['staff-pool']"));
});
test('Admin operations uses actual dashboard, status, series, and exception data',()=>{
 const page=[read('frontend/src/pages/AdminDashboard.tsx'),read('frontend/src/components/dashboard/AdminDashboardHeader.tsx'),read('frontend/src/components/dashboard/AdminRevenue.tsx'),read('frontend/src/components/dashboard/RevenueGraph.tsx'),read('frontend/src/components/dashboard/AdminRecentAppointments.tsx'),read('frontend/src/components/dashboard/AdminCareProgress.tsx'),read('frontend/src/components/dashboard/AdminCompletedAppointments.tsx')].join('\n');
 for(const token of ["api<Stats>('/dashboard')",'/appointments?overdue=true','stats.revenue','stats.collected','series?.find','recentCompleted','statuses?.filter'])assert.ok(page.includes(token),token);
 assert.ok(page.includes('nb-revenue-graph'));
 assert.ok(!page.includes('nb-admin-figures'));
 assert.ok(!page.includes('nb-admin-shortcuts'));
 assert.ok(page.includes('Doanh thu thực thu'));
 assert.ok(page.includes('nb-admin-appointment'));
 assert.doesNotMatch(page,/doanh thu giả|chỉ số mẫu/);
});
test('Notebook theme supports mobile, motion-reduction, keyboard, and collapsible states',()=>{
 const css=read('frontend/src/notebook.css'),entry=read('frontend/src/main.tsx');
 assert.ok(entry.includes("import './notebook.css'"));
 for(const token of ['.nb-app .nb-sidebar','.nb-sidebar.sidebar-open','.nb-nav-link.active','@media(max-width:900px)','@media(max-width:640px)','prefers-reduced-motion:reduce',':focus-visible','.nb-ticket','.nb-staff-task','.nb-admin-stat'])assert.ok(css.includes(token),token);
});

test('decorative notebook controls are removed while sidebar navigation stays usable',()=>{
 const layout=read('frontend/src/components/Layout.tsx');
 const css=read('frontend/src/notebook.css');
 for(const token of ['nb-spine','nb-edge-tab','sb-close']){
  assert.ok(!layout.includes(token),token+' removed from Layout');
  assert.ok(!css.includes(token),token+' removed from CSS');
 }
 assert.ok(layout.includes('aria-label="Mở mục lục"'));
 assert.ok(layout.includes('<span>Mục lục</span>'));
 assert.ok(!layout.includes('<Menu'));
 assert.ok(!css.includes('.nb-collapsed'));
 assert.ok(!css.includes('.nb-collapse-toggle'));
 assert.ok(!css.includes(' .nb-app .nb-brand-words,.nb-app .nb-book-identity,'));
 assert.ok(layout.includes('aria-label="Đóng menu"'));
 assert.ok(layout.includes("onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)"));
 assert.ok(!layout.includes('nb-collapse-toggle'));
 assert.ok(css.includes('min-width:250px'));
 assert.ok(read('frontend/src/workflow-integrity.css').includes('white-space:nowrap;overflow-wrap:normal;word-break:normal'));
 assert.ok(css.includes('border-right:1px solid var(--nb-rule)'));
});
