# PawCare — Bản đồ mã nguồn để sửa nhanh

Mở VS Code tại thư mục repo. Dùng **Ctrl+P** để tìm tên file, **Ctrl+Shift+F** để tìm chữ hoặc tên CSS class. File TSX là giao diện, CSS là trình bày, backend routes là nghiệp vụ/API. Các file bên dưới là đường dẫn tính từ root.

## 1. Dashboard — tách theo từng khối

| Muốn sửa | File |
|---|---|
| Admin: PHÒNG ĐIỀU HÀNH, Toàn cảnh vận hành, mô tả, nút Quản lý lịch hẹn | frontend/src/components/dashboard/AdminDashboardHeader.tsx |
| Admin: doanh thu dự tính, thực thu, chờ thanh toán | frontend/src/components/dashboard/AdminRevenue.tsx |
| Admin: biểu đồ 6 tháng | frontend/src/components/dashboard/RevenueGraph.tsx |
| Admin: lịch hẹn gần đây | frontend/src/components/dashboard/AdminRecentAppointments.tsx |
| Admin: vòng tiến trình và trạng thái | frontend/src/components/dashboard/AdminCareProgress.tsx |
| Admin: các lịch vừa hoàn thành | frontend/src/components/dashboard/AdminCompletedAppointments.tsx |
| Admin: gọi API, lịch quá hẹn, bố cục các khối | frontend/src/pages/AdminDashboard.tsx |
| Staff: tiêu đề, mô tả, nút mở bàn công việc | frontend/src/components/dashboard/StaffDashboardHeader.tsx |
| Staff: danh sách công việc, thời gian, số liệu | frontend/src/components/dashboard/StaffAssignedAppointments.tsx; StaffSchedule.tsx; StaffWorkStats.tsx |
| Customer: lời chào và tiêu đề | frontend/src/components/dashboard/CustomerDashboardHeader.tsx |
| Customer: cover, nút đặt lịch, shortcut | frontend/src/components/dashboard/CustomerWelcomeCover.tsx; CustomerQuickLinks.tsx |

Ví dụ: đổi “Toàn cảnh vận hành.” trong AdminDashboardHeader.tsx tại thẻ h1. Muốn đổi màu chữ “vận hành”, tìm `.nb-admin-intro h1 em` trong frontend/src/notebook.css. Kiểm tra các CSS override phía sau trước khi đổi kích thước/spacing.

## 2. Các màn hình còn lại

| Chức năng | File giao diện | Backend |
|---|---|---|
| Đăng nhập/đăng ký | frontend/src/pages/AuthPage.tsx | backend/src/routes/auth.ts |
| Menu, sidebar, logout | frontend/src/components/Layout.tsx | backend/src/routes/auth.ts |
| Dịch vụ Customer | frontend/src/pages/CustomerServices.tsx; frontend/src/components/ServiceCards.tsx | backend/src/routes/catalog.ts |
| Đặt lịch | frontend/src/pages/Booking.tsx | backend/src/routes/appointments.ts; backend/src/lib/scheduling.ts |
| Lịch hẹn Customer | frontend/src/pages/MyAppointments.tsx | backend/src/routes/appointments.ts |
| Lịch hẹn Admin/Staff | frontend/src/pages/AdminAppointments.tsx | backend/src/routes/appointments.ts; backend/src/routes/assignment.ts |
| Hồ sơ thú cưng | frontend/src/pages/Pets.tsx; frontend/src/components/AppointmentPetProfile.tsx | backend/src/routes/pets.ts; backend/src/lib/care-records.ts |
| Thanh toán | frontend/src/pages/CustomerPayments.tsx; frontend/src/components/PaymentPanel.tsx | backend/src/routes/payments.ts |
| Cài đặt ngân hàng | frontend/src/pages/AdminBankSettings.tsx; frontend/src/pages/Profile.tsx | backend/src/routes/payments.ts |
| Khách hàng | frontend/src/pages/Customers.tsx | backend/src/routes/management.ts |
| Dịch vụ và nhân viên | frontend/src/pages/Catalog.tsx | backend/src/routes/catalog.ts; backend/src/routes/management.ts |
| Thành viên | frontend/src/pages/Team.tsx | backend/src/routes/organizations.ts |
| Tài khoản | frontend/src/pages/Accounts.tsx | backend/src/routes/accounts.ts |
| Số liệu dashboard | frontend/src/pages/AdminDashboard.tsx | backend/src/routes/management.ts |

## 3. CSS và thành phần dùng chung

- frontend/src/main.tsx: danh sách route, phân quyền frontend và thứ tự import CSS. Không đảo thứ tự CSS tùy tiện vì các lớp sau ghi đè lớp trước.
- frontend/src/notebook.css: theme, sidebar, dashboard; tìm `.nb-admin-intro`, `.nb-staff-header`, `.nb-intro`, `.nb-revenue-graph`.
- frontend/src/styles.css, pages.css, legacy.css: nền tảng và bố cục dùng chung.
- frontend/src/appointment-workflow.css, my-appointments.css: giao diện lịch hẹn.
- frontend/src/customer-dashboard.css: giao diện tổng quan Customer.
- frontend/src/customer-payments.css, payment-care.css, payment-admin-polish.css: thanh toán.
- frontend/src/modal-polish.css: modal.
- frontend/src/components/PageHero.tsx: hero dùng chung nhiều trang; chỉnh chữ từng trang tại nơi gọi PageHero.
- frontend/src/components/UI.tsx: các thành phần giao diện dùng chung.
- frontend/src/components/BrandArtwork.tsx, CareArtwork.tsx: minh họa.
- frontend/src/lib/api.ts: gọi API, kiểu dữ liệu và nhãn trạng thái.
- database/: migrations SQL; không sửa migration đã chạy trên production chỉ để đổi giao diện.

## 4. Kiểm tra sau khi sửa

Chạy npm run dev để xem localhost; npm run build, npm run test và các regression tests trước khi merge. Không commit .env. Không cần sửa database để đổi chữ, màu hoặc bố cục.

## 5. Component theo màn hình (đợt tái cấu trúc thứ hai)

Mỗi dòng dưới đây chỉ đến thư mục trong `frontend/src/components/`. Các file trong `pages/` vẫn điều phối route, dữ liệu, trạng thái và các thao tác. Không thay đổi API hoặc database khi chỉ sửa văn bản hoặc giao diện.

| Màn hình | Thư mục | File cần mở |
|---|---|---|
| Staff / Công việc của tôi | dashboard/ | StaffDashboardHeader.tsx, StaffWorkStats.tsx, StaffAssignedAppointments.tsx, StaffSchedule.tsx, StaffWorkNote.tsx |
| Customer / Tổng quan | dashboard/ | CustomerDashboardHeader.tsx, CustomerWelcomeCover.tsx, CustomerQuickLinks.tsx |
| Đăng nhập / đăng ký | auth/ | AuthIntroduction.tsx, AuthFormHeader.tsx |
| Đặt lịch | booking/ | BookingHeader.tsx, BookingSteps.tsx, BookingPetServices.tsx, BookingDateTime.tsx, BookingConfirmation.tsx, BookingSummary.tsx |
| Dịch vụ Customer | services/ | CustomerServicesHeader.tsx, ServiceBookingSteps.tsx, CustomerServicesFooter.tsx; ServiceCards.tsx nằm ngay trong components/ |
| Thú cưng | pets/ | PetsHeader.tsx, PetDetailHeader.tsx, PetEditor.tsx, PetRecordCard.tsx |
| Lịch hẹn Customer | appointments/ | CustomerAppointmentsHeader.tsx, CustomerAppointmentDetails.tsx |
| Lịch hẹn Admin và Staff | appointments/ | AdminStaffAppointmentsHeader.tsx, WorkflowGuide.tsx, AppointmentProgress.tsx, AppointmentDetailSummary.tsx |
| Thanh toán | payments/ | CustomerPaymentsHeader.tsx, PaymentIntroduction.tsx, PaymentStatistics.tsx, BankSettingsHeader.tsx, BankAccountPreview.tsx |
| Quản lý dịch vụ | services/ | AdminCatalogHeader.tsx, ServiceEditor.tsx, ServiceDeleteDialog.tsx |
| Nhân viên | staff/ | TeamHeader.tsx, StaffEditor.tsx |
| Khách hàng | customers/ | CustomersHeader.tsx |
| Tài khoản | accounts/ | AccountsHeader.tsx |
| Thông tin cá nhân | profile/ | ProfileHeader.tsx, ProfileIdentity.tsx |

Một số bảng và form phức tạp vẫn ở file page vì dùng trực tiếp nhiều state/mutation. Tìm theo tên page ở mục 2. CSS vẫn giữ thứ tự nạp cũ để tránh thay đổi giao diện.
