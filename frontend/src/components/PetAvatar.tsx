/**
 * NOTE SỬA - DÙNG CHUNG | BIỂU TƯỢNG THÚ CƯNG
 * - Sửa kích thước tại nơi gọi qua size; species là loài của thú cưng. Hình gốc xem BrandArtwork.tsx. Thay ở đây ảnh hưởng nhiều màn hình.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PetPortrait} from './BrandArtwork';
/** Generic care-record seal. Names, breeds and species remain text; no animal drawing. */
export function PetAvatar({species,size=22}:{species?:string|null;size?:number}){
 return <span className="pet-avatar" aria-hidden="true"><PetPortrait species={species} size={size}/></span>;
}
