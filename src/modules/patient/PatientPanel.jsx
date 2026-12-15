import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import { searchPatients, fullName } from '../../data/patients.js'
import { counters, doctors } from '../../data/clinic.js'
import PatientDetail from './PatientDetail.jsx'
import PrintSlip from './PrintSlip.jsx'

export default function PatientPanel({ onBack }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null) // null = ยังไม่ได้ค้นหา
  const [patient, setPatient] = useState(null)
  const [counterId, setCounterId] = useState('')
  const [doctorId, setDoctorId] = useState('')
  const [slip, setSlip] = useState(null)

  const counterDoctors = useMemo(
    () => doctors.filter((d) => d.counterId === counterId),
    [counterId],
  )

  function handleSearch(e) {
    e.preventDefault()
    const found = searchPatients(query)
    setResults(found)
    setPatient(found.length === 1 ? found[0] : null)
    setCounterId('')
    setDoctorId('')
  }

  function handleClear() {
    setQuery('')
    setResults(null)
    setPatient(null)
    setCounterId('')
    setDoctorId('')
  }

  function handlePrint() {
    const counter = counters.find((c) => c.id === counterId)
    const doctor = doctors.find((d) => d.id === doctorId)
    setSlip({
      patient,
      counter,
      doctor,
      // อักษรนำหน้าคิวตามลำดับเคาน์เตอร์ (A, B, C, ...) + เลขสุ่ม (mock)
      queue: `${String.fromCharCode(65 + counters.indexOf(counter))}${Math.floor(Math.random() * 900) + 100}`,
      printedAt: new Date(),
    })
    // รอให้ใบนำทาง render ก่อนสั่งพิมพ์
    setTimeout(() => window.print(), 50)
  }

  const canPrint = Boolean(patient && counterId && doctorId)

  return (
    <section className="panel patient-panel">
      {/* ---------- ส่วนที่ 1 (10): ค้นหา ---------- */}
      <form className="pp-section pp-search" onSubmit={handleSearch}>
        <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
          ‹ เมนูหลัก
        </Button>
        <TextField
          size="small"
          fullWidth
          autoFocus
          label="HN หรือ ชื่อ-นามสกุล ผู้ป่วย"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" variant="contained" disabled={!query.trim()} className="search-btn">
          ค้นหา
        </Button>
        <Button variant="text" color="inherit" onClick={handleClear}>
          ล้าง
        </Button>
      </form>

      {/* ---------- ส่วนที่ 2 (70): แสดงข้อมูลผู้ป่วย ---------- */}
      <div className="pp-section pp-display">
        {patient ? (
          <PatientDetail patient={patient} />
        ) : results === null ? (
          <div className="pp-empty">
            <p>ค้นหาผู้ป่วยเพื่อแสดงข้อมูล</p>
            <small>ตัวอย่าง: HN 6700001 – 6700004 หรือชื่อ “วงศ์ไทย”</small>
          </div>
        ) : results.length === 0 ? (
          <div className="pp-empty">
            <p>ไม่พบผู้ป่วยที่ตรงกับ “{query}”</p>
          </div>
        ) : (
          <div className="pp-results">
            <p className="pp-results-title">พบ {results.length} รายการ — เลือกผู้ป่วย</p>
            {results.map((p) => (
              <button key={p.hn} type="button" className="pp-result" onClick={() => setPatient(p)}>
                <span className="pp-hn">HN {p.hn}</span>
                <span>{fullName(p)}</span>
                <span className="pp-muted">{p.gender}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---------- ส่วนที่ 3 (20): เลือกจุดบริการ + พิมพ์ ---------- */}
      <div className="pp-section pp-actions">
        <TextField
          select
          size="small"
          label="เคาน์เตอร์ / จุดบริการ"
          value={counterId}
          onChange={(e) => {
            setCounterId(e.target.value)
            setDoctorId('')
          }}
          disabled={!patient}
          className="pp-select"
        >
          {counters.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name} · {c.room}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          size="small"
          label="แพทย์"
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          disabled={!counterId}
          className="pp-select"
        >
          {counterDoctors.map((d) => (
            <MenuItem key={d.id} value={d.id}>
              {d.name}
            </MenuItem>
          ))}
        </TextField>
        <Button
          variant="contained"
          color="secondary"
          disabled={!canPrint}
          onClick={handlePrint}
          className="print-btn"
        >
          Print
        </Button>
      </div>

      {slip && createPortal(<PrintSlip {...slip} />, document.body)}
    </section>
  )
}
