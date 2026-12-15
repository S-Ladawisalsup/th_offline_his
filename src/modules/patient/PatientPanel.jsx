import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Autocomplete from '@mui/material/Autocomplete'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { searchPatients, fullName } from '../../data/patients.js'
import { counters, doctors } from '../../data/clinic.js'
import PatientDetail from './PatientDetail.jsx'

// จำนวนตัวอักษรขั้นต่ำก่อนแสดงรายการแนะนำ
const MIN_CHARS = 3

export default function PatientPanel({ onBack }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null) // null = ยังไม่ได้ค้นหา
  const [patient, setPatient] = useState(null)
  const [counterId, setCounterId] = useState('')
  const [doctorId, setDoctorId] = useState('')
  const [printed, setPrinted] = useState(false)
  const [acOpen, setAcOpen] = useState(false)

  const enoughChars = query.trim().length >= MIN_CHARS
  const suggestions = useMemo(() => (enoughChars ? searchPatients(query) : []), [query, enoughChars])

  const counterDoctors = useMemo(
    () => doctors.filter((d) => d.counterId === counterId),
    [counterId],
  )

  function selectPatient(p) {
    setPatient(p)
    setCounterId('')
    setDoctorId('')
  }

  // ค้นหาจากข้อความ (กดปุ่มค้นหา หรือ Enter โดยไม่ได้เลือกจากรายการ)
  function runSearch(text) {
    const found = searchPatients(text)
    setResults(found)
    selectPatient(found.length === 1 ? found[0] : null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim()) runSearch(query)
  }

  function handleClear() {
    setQuery('')
    setResults(null)
    selectPatient(null)
  }

  const canPrint = Boolean(patient && counterId && doctorId)

  return (
    <section className="panel patient-panel">
      {/* ---------- ส่วนที่ 1 (10): ค้นหา ---------- */}
      <form className="pp-section pp-search" onSubmit={handleSubmit}>
        <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
          ‹ เมนูหลัก
        </Button>
        <Autocomplete
          freeSolo
          fullWidth
          size="small"
          options={suggestions}
          filterOptions={(x) => x} // กรองเองแล้วใน searchPatients
          open={acOpen && enoughChars}
          onOpen={() => setAcOpen(true)}
          onClose={() => setAcOpen(false)}
          inputValue={query}
          onInputChange={(_, value, reason) => {
            if (reason === 'reset') return
            setQuery(value)
            setAcOpen(true)
          }}
          value={null}
          onChange={(_, value) => {
            if (value && typeof value === 'object') {
              setQuery(`${value.hn} ${fullName(value)}`)
              setResults([value])
              selectPatient(value)
            } else if (typeof value === 'string' && value.trim()) {
              runSearch(value)
            }
          }}
          getOptionLabel={(p) => (typeof p === 'string' ? p : `${p.hn} ${fullName(p)}`)}
          isOptionEqualToValue={(a, b) => a.hn === b.hn}
          noOptionsText="ไม่พบผู้ป่วย"
          renderOption={({ key, ...props }, p) => (
            <li key={key} {...props}>
              <span className="ac-option">
                <span className="pp-hn">HN {p.hn}</span>
                <span>{fullName(p)}</span>
                <span className="pp-muted">{p.gender}</span>
              </span>
            </li>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              autoFocus
              label="HN หรือ ชื่อ-นามสกุล ผู้ป่วย (พิมพ์อย่างน้อย 3 ตัวอักษร)"
            />
          )}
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
            <small>ตัวอย่าง: พิมพ์ “670” หรือ “วงศ์” แล้วเลือกจากรายการ</small>
          </div>
        ) : results.length === 0 ? (
          <div className="pp-empty">
            <p>ไม่พบผู้ป่วยที่ตรงกับ “{query}”</p>
          </div>
        ) : (
          <div className="pp-results">
            <p className="pp-results-title">พบ {results.length} รายการ — เลือกผู้ป่วย</p>
            {results.map((p) => (
              <button key={p.hn} type="button" className="pp-result" onClick={() => selectPatient(p)}>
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
        {/* mockup: ไม่ได้สั่งพิมพ์จริง แค่แจ้งเตือน */}
        <Button
          variant="contained"
          color="secondary"
          disabled={!canPrint}
          onClick={() => setPrinted(true)}
          className="print-btn"
        >
          Print
        </Button>
      </div>

      <Snackbar
        open={printed}
        autoHideDuration={2500}
        onClose={() => setPrinted(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setPrinted(false)}>
          ส่งพิมพ์ใบนำทางแล้ว (mockup)
        </Alert>
      </Snackbar>
    </section>
  )
}
