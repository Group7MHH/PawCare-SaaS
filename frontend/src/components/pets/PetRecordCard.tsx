/**
 * NOTE SỬA - CUSTOMER | THẺ HỒ SƠ THÚ CƯNG
 * - Sửa h3, các nhãn giới tính/cân nặng và footer; dữ liệu p lấy từ hồ sơ. Đổi vị trí ảnh/tên: chuyển phần tử trong card-cover/card-body, giữ Link bao quanh để mở đúng hồ sơ.
 * - CSS: pc-record-card, pc-record-card-cover, pc-record-card-body trong care-polish.css; đổi số cột bộ sưu tập tại pc-record-collection.
 * Tra cứu: docs/CODE_MAP.md.
 */
import {PetAvatar} from '../PetAvatar';
import {CareArtwork} from '../CareArtwork';
import {Link} from 'react-router-dom';
import {ClipboardList,ArrowUpRight} from 'lucide-react';
import {speciesName,type Pet} from '../../lib/api';

export function PetRecordCard({p,index}:{p:Pet;index:number}){
 return (
  <Link to={'/pets/'+p.id} className={'pc-record-card pc-record-card--'+(index%3)} aria-label={'Mở hồ sơ chăm sóc của '+p.name}>
    <div className="pc-record-card-cover">
     <span className="pc-record-card-number">HỒ SƠ / {String(index+1).padStart(2,'0')}</span>
     <CareArtwork variant="record"/>
     <span className="pc-record-card-avatar" aria-hidden="true"><PetAvatar species={p.species} size={56}/></span>
     <span className="pc-record-card-species">{speciesName(p.species)}</span>
    </div>
    <div className="pc-record-card-body">
     <span className="pc-record-card-eyebrow">SỔ CHĂM SÓC CÁ NHÂN</span>
     <h3>{p.name}</h3>
     <p>{p.breed||'Chưa cập nhật giống'}</p>
     <div className="pc-record-card-facts"><span><small>GIỚI TÍNH</small><strong>{p.gender==='male'?'Đực':p.gender==='female'?'Cái':'Chưa rõ'}</strong></span><span><small>CÂN NẶNG</small><strong>{p.weight_kg?String(p.weight_kg)+' kg':'Chưa cập nhật'}</strong></span></div>
     <div className="pc-record-card-footer"><span><ClipboardList size={15}/><strong>{p.record_count||0}</strong> lần chăm sóc</span><span className="pc-record-card-open">Mở hồ sơ <ArrowUpRight size={17}/></span></div>
    </div>
   </Link>
 );
}
