import { useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import Slider from '@mui/material/Slider'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Chip from '@mui/material/Chip'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { sections, defaultValues, printers } from './settingData.jsx'

// mockup หน้าตั้งค่าโปรแกรม — เปลี่ยนค่าบนหน้าจอได้ แต่ไม่มีผลกับโปรแกรมจริง
export default function SettingPanel({ onBack }) {
  const [active, setActive] = useState(sections[0].id)
  const [values, setValues] = useState(defaultValues)
  const [dirty, setDirty] = useState(false)
  const [toast, setToast] = useState({ severity: 'success', text: '' })
  const [toastOpen, setToastOpen] = useState(false)

  const set = (key) => (value) => {
    setValues((v) => ({ ...v, [key]: value }))
    setDirty(true)
  }
  const notify = (text, severity = 'success') => {
    setToast({ severity, text })
    setToastOpen(true)
  }

  const section = sections.find((s) => s.id === active)

  // ---------- control แต่ละชนิด ----------
  function renderControl(f) {
    const value = values[f.key]
    switch (f.type) {
      case 'select':
        return (
          <TextField select size="small" value={value} onChange={(e) => set(f.key)(e.target.value)} className="st-input">
            {f.options.map((o) => (
              <MenuItem key={o} value={o}>
                {o}
              </MenuItem>
            ))}
          </TextField>
        )
      case 'printer':
        return (
          <div className="st-inline">
            <TextField select size="small" value={value} onChange={(e) => set(f.key)(e.target.value)} className="st-input">
              {printers.map((p) => (
                <MenuItem key={p.name} value={p.name}>
                  <span className="st-printer">
                    <span className={`st-dot ${p.online ? 'on' : 'off'}`} />
                    {p.name}
                  </span>
                </MenuItem>
              ))}
            </TextField>
            <Button size="small" variant="outlined" color="inherit" onClick={() => notify(`ส่งหน้าทดสอบไปที่ “${value}” แล้ว (mockup)`)}>
              ทดสอบพิมพ์
            </Button>
          </div>
        )
      case 'toggle':
        return (
          <ToggleButtonGroup
            exclusive
            size="small"
            value={value}
            onChange={(_, v) => v && set(f.key)(v)}
            className="st-toggle"
          >
            {f.options.map((o) => (
              <ToggleButton key={o} value={o}>
                {o}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        )
      case 'switch':
        return <Switch checked={value} onChange={(e) => set(f.key)(e.target.checked)} />
      case 'slider':
        return (
          <div className="st-slider">
            <Slider
              size="small"
              value={value}
              min={f.min}
              max={f.max}
              step={f.step}
              onChange={(_, v) => set(f.key)(v)}
            />
            <span className="st-slider-value">
              {value}
              {f.suffix}
            </span>
          </div>
        )
      case 'path':
        return (
          <div className="st-inline">
            <TextField size="small" value={value} onChange={(e) => set(f.key)(e.target.value)} className="st-input mono" />
            <Button size="small" variant="outlined" color="inherit" onClick={() => notify('เปิดหน้าต่างเลือกโฟลเดอร์ (mockup)', 'info')}>
              เลือก…
            </Button>
          </div>
        )
      case 'text':
        return (
          <TextField
            size="small"
            value={value}
            type={f.secret ? 'password' : 'text'}
            onChange={(e) => set(f.key)(e.target.value)}
            className={`st-input ${f.mono ? 'mono' : ''}`}
          />
        )
      case 'action':
        return (
          <div className="st-inline">
            {f.status && <Chip size="small" color={f.status.color} variant="outlined" label={f.status.label} />}
            <Button size="small" variant="outlined" onClick={() => notify(f.result)}>
              {f.button}
            </Button>
          </div>
        )
      case 'info':
        return <span className={`st-info ${f.mono ? 'mono' : ''}`}>{f.value}</span>
      default:
        return null
    }
  }

  return (
    <section className="panel setting-panel">
      {/* ---------- ซ้าย: หมวดการตั้งค่า ---------- */}
      <nav className="st-nav">
        <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
          ‹ เมนูหลัก
        </Button>
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className={`st-nav-item ${s.id === active ? 'active' : ''}`}
                onClick={() => setActive(s.id)}
              >
                <span className="st-nav-icon">{s.icon}</span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.subtitle}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---------- ขวา: รายการตั้งค่าของหมวดที่เลือก ---------- */}
      <div className="st-main">
        <header className="st-head">
          <h2>{section.title}</h2>
          <p>{section.description}</p>
        </header>

        <div className="st-body">
          {section.groups.map((g) => (
            <div key={g.title} className="st-group">
              <h3>{g.title}</h3>
              {g.fields.map((f) => (
                <div key={f.key ?? f.label} className="st-row">
                  <div className="st-label">
                    <span>{f.label}</span>
                    {f.hint && <small>{f.hint}</small>}
                  </div>
                  <div className="st-control">{renderControl(f)}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <footer className="st-foot">
          <span className="pp-muted">{dirty ? '● มีการเปลี่ยนแปลงที่ยังไม่บันทึก' : 'การตั้งค่าเป็นปัจจุบัน'}</span>
          <Button
            color="inherit"
            onClick={() => {
              setValues(defaultValues)
              setDirty(false)
              notify('คืนค่าเริ่มต้นแล้ว', 'info')
            }}
          >
            คืนค่าเริ่มต้น
          </Button>
          <Button
            variant="contained"
            disabled={!dirty}
            onClick={() => {
              setDirty(false)
              notify('บันทึกการตั้งค่าแล้ว (mockup)')
            }}
          >
            บันทึก
          </Button>
        </footer>
      </div>

      <Snackbar
        open={toastOpen}
        autoHideDuration={2500}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={toast.severity} variant="filled" onClose={() => setToastOpen(false)}>
          {toast.text}
        </Alert>
      </Snackbar>
    </section>
  )
}
