/**
 * NOTE SỬA - DÙNG CHUNG | TIÊU ĐỀ THÔNG TIN CÁ NHÂN
 * - Sửa eyebrow/title/description tại PageTitle. CSS chung PageHero; bố cục các form ở pages/Profile.tsx.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PageTitle} from '../UI';

export function ProfileHeader(){
 return (
  <PageTitle eyebrow="TÀI KHOẢN" title="Thông tin cá nhân" description="Quản lý thông tin tài khoản và bảo mật của bạn."/>
 );
}
