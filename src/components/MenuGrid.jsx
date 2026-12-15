import { icons } from './icons.jsx'

export const menus = [
  { id: 'patient', title: 'Patient', subtitle: 'ผู้ป่วย' },
  { id: 'document', title: 'Document', subtitle: 'เอกสาร' },
  { id: 'lab', title: 'Lab', subtitle: 'ห้องปฏิบัติการ' },
  { id: 'xray', title: 'X-Ray', subtitle: 'รังสีวิทยา' },
  { id: 'special', title: 'Special Examination', subtitle: 'การตรวจพิเศษ' },
  { id: 'pharmacy', title: 'Pharmacy', subtitle: 'เภสัชกรรม' },
  { id: 'financial', title: 'Financial', subtitle: 'การเงิน' },
  { id: 'setting', title: 'Setting', subtitle: 'ตั้งค่า' },
]

export default function MenuGrid({ onSelect }) {
  return (
    <nav className="menu-grid" aria-label="เมนูหลัก">
      {menus.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`menu-tile menu-${m.id}`}
          onClick={() => onSelect?.(m.id)}
        >
          <span className="menu-icon">{icons[m.id]}</span>
          <span className="menu-title">{m.title}</span>
          <span className="menu-subtitle">{m.subtitle}</span>
        </button>
      ))}
      {/* ช่องที่ 9 เว้นไว้สำหรับเมนูในอนาคต */}
      <div className="menu-tile menu-empty" aria-hidden="true" />
    </nav>
  )
}
