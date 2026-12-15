import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Autocomplete from '@mui/material/Autocomplete'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { searchLabs, labDepartments, formatBaht } from '../../data/labs.js'

// จำนวนตัวอักษรขั้นต่ำก่อนแสดงรายการแนะนำ (code บางตัวสั้น เช่น K, NA)
const MIN_CHARS = 1

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </svg>
  )
}

export default function LabPanel({ onBack }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null) // lab ที่เลือกในช่องค้นหา (ยังไม่ได้ Add)
  const [acOpen, setAcOpen] = useState(false)
  const [items, setItems] = useState([])
  const [deptId, setDeptId] = useState('')
  const [toast, setToast] = useState({ severity: 'success', text: '' })
  const [toastOpen, setToastOpen] = useState(false)
  const notify = (severity, text) => {
    setToast({ severity, text })
    setToastOpen(true)
  }

  const addedCodes = useMemo(() => new Set(items.map((i) => i.code)), [items])
  const enoughChars = query.trim().length >= MIN_CHARS
  const options = useMemo(() => (enoughChars ? searchLabs(query) : []), [query, enoughChars])
  const total = items.reduce((sum, i) => sum + i.price, 0)

  function handleAdd(e) {
    e?.preventDefault()
    if (!selected) return
    if (addedCodes.has(selected.code)) {
      notify('warning', `${selected.code} อยู่ในรายการแล้ว`)
      return
    }
    setItems((prev) => [...prev, selected])
    setSelected(null)
    setQuery('')
  }

  function removeItem(code) {
    setItems((prev) => prev.filter((i) => i.code !== code))
  }

  const canPrint = items.length > 0 && Boolean(deptId)

  return (
    <section className="panel patient-panel lab-panel">
      {/* ---------- ส่วนที่ 1 (10): ค้นหา Lab + Add ---------- */}
      <form className="pp-section pp-search" onSubmit={handleAdd}>
        <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
          ‹ เมนูหลัก
        </Button>
        <Autocomplete
          fullWidth
          size="small"
          options={options}
          filterOptions={(x) => x} // กรองเองแล้วใน searchLabs
          open={acOpen && enoughChars}
          onOpen={() => setAcOpen(true)}
          onClose={() => setAcOpen(false)}
          value={selected}
          onChange={(_, value) => setSelected(value)}
          inputValue={query}
          onInputChange={(_, value) => setQuery(value)}
          getOptionLabel={(l) => `${l.code} — ${l.name}`}
          isOptionEqualToValue={(a, b) => a.code === b.code}
          getOptionDisabled={(l) => addedCodes.has(l.code)}
          noOptionsText="ไม่พบรายการ Lab"
          renderOption={({ key, ...props }, l) => (
            <li key={key} {...props}>
              <span className="lab-option">
                <span className="pp-hn">{l.code}</span>
                <span>{l.name}</span>
                <span className="pp-muted">
                  {addedCodes.has(l.code) ? 'เพิ่มแล้ว' : `${formatBaht(l.price)} ฿`}
                </span>
              </span>
            </li>
          )}
          renderInput={(params) => (
            <TextField {...params} autoFocus label="ค้นหา Lab (Code หรือ ชื่อ Lab)" />
          )}
        />
        <Button type="submit" variant="contained" disabled={!selected} className="search-btn">
          + Add
        </Button>
      </form>

      {/* ---------- ส่วนที่ 2 (70): ตารางรายการ Lab ---------- */}
      <div className="pp-section lab-table-wrap">
        <table className="lab-table">
          <colgroup>
            <col style={{ width: '6%' }} />
            <col style={{ width: '13%' }} />
            <col />
            <col style={{ width: '16%' }} />
            <col style={{ width: '15%' }} />
            <col style={{ width: '8%' }} />
          </colgroup>
          <thead>
            <tr>
              <th className="num">#</th>
              <th>Code</th>
              <th>ชื่อ Lab</th>
              <th>Unit</th>
              <th className="num">ราคา (บาท)</th>
              <th aria-label="ลบ" />
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr className="lab-empty">
                <td colSpan={6}>ยังไม่มีรายการ — ค้นหา Lab ด้านบนแล้วกด Add</td>
              </tr>
            ) : (
              items.map((l, i) => (
                <tr key={l.code}>
                  <td className="num pp-muted">{i + 1}</td>
                  <td className="pp-hn">{l.code}</td>
                  <td>{l.name}</td>
                  <td className="pp-muted">{l.unit}</td>
                  <td className="num">{formatBaht(l.price)}</td>
                  <td className="center">
                    <Tooltip title="ลบรายการ">
                      <IconButton size="small" className="lab-del" onClick={() => removeItem(l.code)}>
                        <TrashIcon />
                      </IconButton>
                    </Tooltip>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4}>
                รวมทั้งหมด <span className="pp-muted">({items.length} รายการ)</span>
              </td>
              <td className="num">{formatBaht(total)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* ---------- ส่วนที่ 3 (20): หน่วยงาน + Print ---------- */}
      <div className="pp-section pp-actions">
        <TextField
          select
          size="small"
          label="หน่วยงาน"
          value={deptId}
          onChange={(e) => setDeptId(e.target.value)}
          className="pp-select"
        >
          {labDepartments.map((d) => (
            <MenuItem key={d.id} value={d.id}>
              {d.name}
            </MenuItem>
          ))}
        </TextField>
        <div className="lab-summary">
          <span className="pp-muted">ยอดรวม</span>
          <strong>{formatBaht(total)} ฿</strong>
        </div>
        {/* mockup: ไม่ได้สั่งพิมพ์จริง */}
        <Button
          variant="contained"
          color="secondary"
          disabled={!canPrint}
          onClick={() => notify('success', 'ส่งพิมพ์ใบสั่งตรวจ Lab แล้ว (mockup)')}
          className="print-btn"
        >
          Print
        </Button>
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
