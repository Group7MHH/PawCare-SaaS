/**
 * NOTE SỬA - ĐẶT LỊCH | CHỌN THÚ CƯNG VÀ DỊCH VỤ
 * - Sửa title/sub của hai Panel; tên, giống, icon thú cưng ở pets.map. ServiceCards hiển thị dịch vụ; sửa mẫu thẻ ở components/ServiceCards.tsx.
 * - Muốn đổi vị trí hai Panel: chuyển cả Panel cùng nội dung. CSS: selection-grid, selection-card, pc-booking-service-picker, pc-multi-total. Giá và thời lượng là props, không hardcode.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {Check,Plus} from 'lucide-react';
import type {Dispatch,SetStateAction} from 'react';
import {money,type Pet,type Service} from '../../lib/api';
import {PetAvatar} from '../PetAvatar';
import {Panel,Empty} from '../UI';
import {ServiceCards} from '../ServiceCards';

export function BookingPetServices({pets,services,petId,setPetId,serviceIds,setServiceIds,setTime,duration,selected,availableServiceCount,totalPrice,onAddPet}:{pets:Pet[];services:Service[];petId:string;setPetId:(v:string)=>void;serviceIds:number[];setServiceIds:Dispatch<SetStateAction<number[]>>;setTime:(v:string)=>void;duration:number;selected:Service[];availableServiceCount:number;totalPrice:number;onAddPet:()=>void}){
 return (
  <><Panel title="1. Chọn người bạn nhỏ" sub="Bạn nhỏ nào sẽ được PawCare chăm sóc hôm nay?"><div className="selection-grid">{pets.map(p=><button key={p.id} type="button" aria-pressed={petId===String(p.id)} className={`selection-card ${petId===String(p.id)?'selected':''}`} onClick={()=>setPetId(String(p.id))}><span className="selection-icon"><PetAvatar species={p.species} size={24}/></span><div><strong>{p.name}</strong><small>{p.breed||'Thú cưng'}</small></div>{petId===String(p.id)&&<Check size={18} className="check-mark"/>}</button>)}</div>{!pets.length&&<Empty title="Bạn chưa thêm thú cưng" description="Hãy tạo hồ sơ cho bé trước khi đặt lịch." action={<button className="button button-secondary" onClick={onAddPet}><Plus size={16}/> Thêm thú cưng</button>}/>}</Panel><Panel title="2. Chọn dịch vụ" sub="Chọn các dịch vụ đang cung cấp; tổng thời lượng cần phù hợp giờ mở cửa."><div className="pc-booking-service-picker"><ServiceCards services={services} selectedIds={serviceIds} totalDuration={duration} onToggle={id=>{setServiceIds(ids=>ids.includes(id)?ids.filter(item=>item!==id):[...ids,id]);setTime('');}}/></div><div className="pc-multi-total"><strong>Đã chọn {selected.length} / {availableServiceCount} dịch vụ</strong><span>{duration} phút · {money(totalPrice)}</span></div>{duration>600&&<p className="form-hint form-hint-error" role="alert">Tổng thời lượng tối đa là 600 phút. Hãy bỏ bớt dịch vụ để tiếp tục.</p>}</Panel></>
 );
}
