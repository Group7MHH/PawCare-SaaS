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


## 6. Sổ tay sửa nhanh ngay khi bảo vệ

Tất cả page, component giao diện, CSS chính và API route đã được bổ sung chú thích tiếng Việt với từ khóa **NOTE SỬA**. Các chú thích chỉ hướng dẫn, không thực thi. Mở file bằng Ctrl+P; tìm NOTE SỬA hoặc className bằng Ctrl+F trong file, Ctrl+Shift+F trong toàn dự án. Không cần nhớ số dòng vì chúng thay đổi sau mỗi commit.

### 6.1. Đổi chữ, màu, kích thước

- Đổi chữ nhỏ/tiêu đề/mô tả: tìm eyebrow/title/description ở Header tương ứng; hoặc h1, h2, p trong Dashboard.
- Đổi tên nút: sửa chữ nằm giữa hai thẻ button/Link; giữ onClick, to, disabled và type. Đổi placeholder chỉ đổi chữ gợi ý, không đổi tên field.
- Đổi màu: trong VS Code, tìm selector tương ứng với className; ví dụ Admin Dashboard dùng .nb-admin-intro h1 em trong notebook.css. Chỉ thay giá trị color (chữ) hoặc background (nền). Ví dụ `color: #ae7954` → `color: #2B6F8F`.
- Đổi cỡ chữ: font-size; đậm: font-weight; khoảng cách trong khối: padding; khoảng cách ngoài: margin; khoảng cách giữa phần tử trong flex/grid: gap; góc bo: border-radius.
- Để tìm đúng CSS: mở web localhost, nhấn F12, Ctrl+Shift+C, chọn phần tử, xem Styles/Computed và tên file/quy tắc đang có hiệu lực. Các rule bị gạch ngang đã bị ghi đè. Không sửa tất cả rule giống tên một cách máy móc.
- Đổi một màn hình: chỉnh selector riêng hoặc thêm class phạm vi màn hình. Sửa PageHero, Panel, Button hay CSS chung có thể ảnh hưởng cả ba vai trò.

### 6.2. Đổi vị trí khối trên trang

React hiển thị các khối theo thứ tự JSX. Cắt nguyên khối (kể cả thẻ mở/đóng, props, điều kiện hiển thị) và dán tại vị trí phù hợp trong cùng phần tử cha. Ví dụ tại pages/Overview.tsx, đổi thứ tự hai dòng sau:

```tsx
<CustomerWelcomeCover/>
<CustomerQuickLinks/>
```

thành:

```tsx
<CustomerQuickLinks/>
<CustomerWelcomeCover/>
```

Giữ CustomerDashboardHeader và firstName. Không cần tạo component mới. Không di chuyển hook như useQuery/useState vào JSX.

**Admin:** tại pages/AdminDashboard.tsx, chuyển cả div nb-admin-mosaic nếu muốn đưa doanh thu xuống dưới lịch đã hoàn thành. Hai cột dưới nằm trong nb-admin-lower: chuyển cả component AdminRecentAppointments và div nb-admin-sidebar-panels để đảo trái/phải; kiểm tra CSS grid.

**Staff:** tại pages/StaffDashboard.tsx, đổi vị trí StaffAssignedAppointments và StaffSchedule trong nb-staff-workspace để đảo hai vùng. Giữ props shown, today, schedule. Cần đổi độ rộng thì tìm nb-staff-workspace trong notebook.css.

**Đặt lịch:** tại pages/Booking.tsx, muốn tóm tắt bên trái, đưa BookingSummary trước div chứa các bước và các nút trong booking-grid, rồi kiểm tra CSS grid. Không đảo thứ tự các bước chỉ bằng cách đổi vị trí nhãn, vì step điều khiển form đang hiện.

**Form:** di chuyển trọn một Field (cả label và input) hoặc label chứa input. Không bỏ value, onChange, required, name hoặc điều kiện theo vai trò. Đổi hai nút bằng chuyển nguyên thẻ; không thay onClick để làm đẹp.

### 6.3. Đổi bố cục CSS

Ví dụ minh họa (chỉ sửa selector cụ thể đã tìm được, không dán nguyên ví dụ vào mọi trang):

```css
/* Hai cột với tỷ lệ 2:1 */
grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
gap: 16px;

/* Căn phần tử flex về bên phải */
justify-content: flex-end;

/* Căn giữa nội dung chữ */
text-align: center;
```

- Đổi số cột thẻ: grid-template-columns: repeat(3, minmax(0, 1fr)); đổi 3 thành số cột phù hợp. Giữ media query mobile để không tràn.
- Khi chỉ muốn đảo trái/phải, ưu tiên đổi thứ tự JSX để thứ tự đọc và bàn phím khớp giao diện. Đừng dùng position:absolute cho mọi khối.
- Sidebar: Layout.tsx chứa menu; notebook.css/styles.css điều khiển chiều rộng và bố cục. Kiểm tra cả phần main-area khi đổi chiều rộng.
- Modal: đổi max-width ở selector của đúng modal; kiểm tra nút đóng, cuộn nội dung và màn hình nhỏ. Tránh thay body overflow tùy tiện.

### 6.4. Thay đổi bảng và menu

- Bảng: th là tiêu đề cột, td là dữ liệu tương ứng. Đổi chỗ cả th và td cùng thứ tự, đồng thời kiểm tra colgroup và data-label nếu có. Đổi chữ tiêu đề cột không yêu cầu sửa API. Thêm dữ liệu mới thì cần xác nhận API trả về trường đó.
- Menu: trong components/Layout.tsx, mỗi object có title (nhãn), to (đường dẫn), icon (biểu tượng). Muốn đổi thứ tự, cắt cả object, dán vị trí mới trong mảng đúng vai trò. Đổi icon cần import tên icon từ lucide-react. Không đưa menu Admin vào Customer hoặc Staff.
- Tìm dữ liệu: page dùng useQuery để tải và useMutation để cập nhật. Sửa nhãn ở component, sửa thứ tự hiển thị ở page, chỉ sửa backend khi thực sự thay đổi nghiệp vụ.

### 6.5. Các tình huống thầy có thể yêu cầu

| Yêu cầu | Mở file | Tìm / cách sửa |
|---|---|---|
| Đổi tiêu đề Admin | AdminDashboardHeader.tsx | h1, em, p |
| Đổi màu chữ nhấn | notebook.css | .nb-admin-intro h1 em; color |
| Đưa doanh thu xuống dưới | AdminDashboard.tsx | di chuyển cả nb-admin-mosaic |
| Đảo hai cột Staff | StaffDashboard.tsx | thứ tự hai component trong nb-staff-workspace |
| Đổi số lịch hiển thị Staff | StaffDashboard.tsx | slice(0,5) của shown, không đổi bộ lọc quyền |
| Đưa nút nhanh Customer lên trên | Overview.tsx | di chuyển CustomerQuickLinks |
| Đổi tên/thứ tự mục menu | Layout.tsx | title và thứ tự object trong mảng của đúng vai trò |
| Đổi chữ nút đặt lịch | Booking.tsx | booking-actions |
| Đổi vị trí khung tóm tắt | Booking.tsx + CSS | BookingSummary / booking-grid |
| Đổi trường ngày sinh và cân nặng | PetEditor.tsx | đổi thứ tự Field |
| Đổi bố cục thẻ thú cưng | PetRecordCard.tsx + care-polish.css | pc-record-card, pc-record-card-cover |
| Đổi tiêu đề lịch hẹn Staff/Admin | AdminStaffAppointmentsHeader.tsx | role chọn đúng vế title |
| Đổi thứ tự cột lịch | AdminAppointments.tsx | colgroup/th/td/data-label |
| Đổi màu hoặc rộng modal lịch Customer | my-appointments.css | pc-my-appointment-dialog, pc-my-detail-grid |
| Đổi thứ tự ô thanh toán | PaymentStatistics.tsx | chuyển cả pc-wallet-stat |
| Đổi cách hiển thị tiền | lib/api.ts | money |
| Đổi nhãn trạng thái | lib/api.ts + component liên quan | statusName, nhãn riêng tại màn hình |
| Đổi cách tính doanh thu | backend/src/routes/management.ts | dashboard query; phải kiểm tra nghiệp vụ và test |

### 6.6. Sửa xong kiểm tra và đưa lên web

1. Lưu Ctrl+S; xem lại localhost bằng npm run dev.
2. Kiểm tra npm run build và npm run test. Với thay đổi nghiệp vụ, chạy regression tests theo CI.
3. Source Control (Ctrl+Shift+G): xem Changes, stage đúng file, nhập commit message và Commit; Publish Branch/Sync Changes.
4. Tạo PR, đợi CI pass, merge main; nếu Render Auto-Deploy bật, kiểm tra Events. Không commit file .env hoặc thông tin bí mật.
5. Nếu chỉ cần thử thay đổi để trả lời thầy, không cần push. Có thể dùng Ctrl+Z hoặc kiểm tra diff để hoàn tác đúng thay đổi của mình.

Các chú thích không thay đổi API, database, quyền truy cập hoặc thiết kế hiện tại. Migrations đã chạy không được sửa chỉ để đổi giao diện. Test và file SVG gốc không thêm chú thích chỉnh giao diện, để giữ ổn định.
