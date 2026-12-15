import Chip from '@mui/material/Chip'
import { fullName } from '../../data/patients.js'

function thaiDate(iso) {
  return new Date(iso).toLocaleDateString('th-TH', { dateStyle: 'long' })
}

function ageText(iso) {
  const b = new Date(iso)
  const now = new Date()
  let y = now.getFullYear() - b.getFullYear()
  let m = now.getMonth() - b.getMonth()
  if (now.getDate() < b.getDate()) m -= 1
  if (m < 0) {
    y -= 1
    m += 12
  }
  return `${y} ปี ${m} เดือน`
}

function ChipList({ items, color, empty = 'ไม่มี' }) {
  if (!items.length) return <span className="pp-muted">{empty}</span>
  return (
    <span className="chip-list">
      {items.map((i) => (
        <Chip key={i} label={i} color={color} size="small" variant="outlined" />
      ))}
    </span>
  )
}

export default function PatientDetail({ patient: p }) {
  const fields = [
    { label: 'วันเดือนปีเกิด', value: thaiDate(p.birthDate) },
    { label: 'อายุ', value: ageText(p.birthDate) },
    { label: 'เพศ', value: p.gender },
    { label: 'เลขบัตรประชาชน', value: p.citizenId },
    { label: 'โทรศัพท์', value: p.phone },
    { label: 'สิทธิการรักษา', value: p.rights },
    { label: 'ที่อยู่', value: p.address, wide: true },
  ]

  return (
    <div className="pd">
      <div className="pd-head">
        <div className="pd-avatar">{p.firstName.charAt(0)}</div>
        <div className="pd-name">
          <span className="pp-hn">HN {p.hn}</span>
          <strong>{fullName(p)}</strong>
        </div>
        <div className="pd-blood">
          <span>กรุ๊ปเลือด</span>
          <strong>{p.bloodGroup}</strong>
        </div>
      </div>

      <dl className="pd-grid">
        {fields.map((f) => (
          <div key={f.label} className={f.wide ? 'pd-field wide' : 'pd-field'}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <dl className="pd-alerts">
        <div className={`pd-alert ${p.drugAllergies.length ? 'danger' : ''}`}>
          <dt>⚠ แพ้ยา</dt>
          <dd>
            <ChipList items={p.drugAllergies} color="error" empty="ไม่มีประวัติแพ้ยา" />
          </dd>
        </div>
        <div className={`pd-alert ${p.foodAllergies.length ? 'warn' : ''}`}>
          <dt>แพ้อาหาร</dt>
          <dd>
            <ChipList items={p.foodAllergies} color="warning" empty="ไม่มีประวัติแพ้อาหาร" />
          </dd>
        </div>
        <div className="pd-alert">
          <dt>โรคประจำตัว</dt>
          <dd>
            <ChipList items={p.chronicDiseases} color="primary" />
          </dd>
        </div>
      </dl>
    </div>
  )
}
