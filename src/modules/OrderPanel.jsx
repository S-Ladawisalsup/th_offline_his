import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Autocomplete from '@mui/material/Autocomplete'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { orderConfigs, searchCatalog, formatBaht, usagePresets } from '../data/orders.js'

// ความกว้างคอลัมน์ (null = ยืดเต็มที่เหลือ) ใช้ร่วมกันระหว่างตารางรายการและแถวรวม
const COLS_BASIC = ['6%', '13%', null, '16%', '15%', '8%']
//                 #     Code   ชื่อ/วิธีใช้ Unit  ราคา/หน่วย Qty    รวม    ลบ
const COLS_DOSAGE = ['4%', '13%', null, '9%', '10%', '9%', '11%', '5%']

function Cols({ widths }) {
  return (
    <colgroup>
      {widths.map((w, i) => (
        <col key={i} style={w ? { width: w } : undefined} />
      ))}
    </colgroup>
  )
}

const qtyNum = (item) => parseInt(item.qty, 10) || 0

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </svg>
  )
}

// หน้าสั่งตรวจ/สั่งยาแบบ 10 : 70 : 20 ใช้ร่วมกันระหว่าง Lab / X-Ray / Special Examination / Pharmacy
// type = key ใน orderConfigs; config.withDosage = มีช่อง Qty และวิธีใช้ (Pharmacy)
export default function OrderPanel({ type, onBack }) {
  const config = orderConfigs[type]
  const dosage = Boolean(config.withDosage)
  const cols = dosage ? COLS_DOSAGE : COLS_BASIC
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null) // รายการที่เลือกในช่องค้นหา (ยังไม่ได้ Add)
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
  const enoughChars = query.trim().length >= config.minChars
  const options = useMemo(
    () => (enoughChars ? searchCatalog(config.catalog, query) : []),
    [config, query, enoughChars],
  )
  // Lab / X-Ray / Special: qty = 1 เสมอ
  const total = items.reduce((sum, i) => sum + i.price * qtyNum(i), 0)
  const invalidRows = dosage ? items.filter((i) => qtyNum(i) < 1 || !i.usage.trim()).length : 0

  function handleAdd(e) {
    e?.preventDefault()
    if (!selected) return
    if (addedCodes.has(selected.code)) {
      notify('warning', `${selected.code} อยู่ในรายการแล้ว`)
      return
    }
    const item = dosage
      ? { ...selected, qty: String(selected.defaultQty ?? 1), usage: selected.defaultUsage ?? '' }
      : { ...selected, qty: '1' }
    setItems((prev) => [...prev, item])
    setSelected(null)
    setQuery('')
  }

  function updateItem(code, patch) {
    setItems((prev) => prev.map((i) => (i.code === code ? { ...i, ...patch } : i)))
  }

  function removeItem(code) {
    setItems((prev) => prev.filter((i) => i.code !== code))
  }

  const canPrint = items.length > 0 && Boolean(deptId) && invalidRows === 0

  return (
    <section className="panel patient-panel lab-panel">
      {/* ---------- ส่วนที่ 1 (10): ค้นหา + Add ---------- */}
      <form className="pp-section pp-search" onSubmit={handleAdd}>
        <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
          ‹ เมนูหลัก
        </Button>
        <Autocomplete
          fullWidth
          size="small"
          options={options}
          filterOptions={(x) => x} // กรองเองแล้วใน searchCatalog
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
          noOptionsText={config.noOptionsText}
          renderOption={({ key, ...props }, l) => (
            <li key={key} {...props}>
              <span className="lab-option">
                <span className="pp-hn">{l.code}</span>
                <span>{l.name}</span>
                <span className="pp-muted">
                  {addedCodes.has(l.code)
                    ? 'เพิ่มแล้ว'
                    : `${formatBaht(l.price)} ฿${dosage ? ` / ${l.unit}` : ''}`}
                </span>
              </span>
            </li>
          )}
          renderInput={(params) => <TextField {...params} autoFocus label={config.searchLabel} />}
        />
        <Button type="submit" variant="contained" disabled={!selected} className="search-btn">
          + Add
        </Button>
      </form>

      {/* ---------- ส่วนที่ 2 (70): ตารางรายการ ---------- */}
      <div className="pp-section lab-table-wrap">
        <div className="lab-table-scroll">
          <table className={`lab-table ${dosage ? 'dosage' : ''}`}>
            <Cols widths={cols} />
            <thead>
              <tr>
                <th className="num">#</th>
                <th>Code</th>
                <th>{config.nameHeader}</th>
                <th>Unit</th>
                <th className="num">{dosage ? 'ราคา/หน่วย' : 'ราคา (บาท)'}</th>
                {dosage && <th className="center">Qty</th>}
                {dosage && <th className="num">รวม (บาท)</th>}
                <th aria-label="ลบ" />
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr className="lab-empty">
                  <td colSpan={cols.length}>{config.emptyText}</td>
                </tr>
              ) : (
                items.map((l, i) => (
                  <tr key={l.code}>
                    <td className="num pp-muted">{i + 1}</td>
                    <td className="pp-hn">{l.code}</td>
                    {dosage ? (
                      <td className="drug-cell">
                        <div className="drug-name" title={l.name}>
                          {l.name}
                        </div>
                        <Autocomplete
                          freeSolo
                          size="small"
                          options={usagePresets}
                          inputValue={l.usage}
                          onInputChange={(_, value) => updateItem(l.code, { usage: value })}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              placeholder="วิธีใช้"
                              error={!l.usage.trim()}
                              className="usage-input"
                            />
                          )}
                        />
                      </td>
                    ) : (
                      <td>{l.name}</td>
                    )}
                    <td className="pp-muted">{l.unit}</td>
                    <td className="num">{formatBaht(l.price)}</td>
                    {dosage && (
                      <td className="center">
                        <TextField
                          size="small"
                          value={l.qty}
                          error={qtyNum(l) < 1}
                          onChange={(e) =>
                            updateItem(l.code, { qty: e.target.value.replace(/\D/g, '').slice(0, 4) })
                          }
                          slotProps={{
                            htmlInput: { inputMode: 'numeric', 'aria-label': `จำนวน ${l.code}` },
                          }}
                          className="qty-input"
                        />
                      </td>
                    )}
                    {dosage && <td className="num">{formatBaht(l.price * qtyNum(l))}</td>}
                    <td className="center">
                      <Tooltip title="ลบรายการ">
                        <IconButton
                          size="small"
                          className="lab-del"
                          onClick={() => removeItem(l.code)}
                        >
                          <TrashIcon />
                        </IconButton>
                      </Tooltip>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* แถวรวม: อยู่นอกส่วนที่ scroll จึงชิดขอบล่างเสมอ (ใช้ colgroup เดียวกันให้คอลัมน์ตรงกัน) */}
        <div className="lab-total">
          <table className="lab-table">
            <Cols widths={cols} />
            <tfoot>
              <tr>
                <td colSpan={cols.length - 2}>
                  รวมทั้งหมด <span className="pp-muted">({items.length} รายการ)</span>
                  {invalidRows > 0 && (
                    <span className="total-warn"> · กรุณาระบุจำนวนและวิธีใช้ให้ครบ</span>
                  )}
                </td>
                <td className="num">{formatBaht(total)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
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
          {config.departments.map((d) => (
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
          onClick={() => notify('success', config.printText)}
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
