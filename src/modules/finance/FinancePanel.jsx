import { useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { patients, searchPatients, fullName } from '../../data/patients.js'
import { chargeCategories, chargesByHn, defaultNote, calcRow } from '../../data/finance.js'
import { formatBaht } from '../../data/orders.js'
import ReceiptPreview from './ReceiptPreview.jsx'

const emptyRows = () =>
  chargeCategories.map((c) => ({ key: c.key, title: c.title, price: '', discount: '' }))

// แถวค่าใช้จ่ายของคนไข้: ใช้หัวข้อเดิม แล้วเติมราคา/ส่วนลดตัวอย่างของ HN นั้น
function rowsFor(patient) {
  const charges = chargesByHn[patient.hn] || {}
  return emptyRows().map((r) => ({
    ...r,
    price: charges[r.key] || '',
    discount: charges.discount?.[r.key] || '',
  }))
}

let receiptSeq = 1024

export default function FinancePanel({ onBack }) {
  const [patient, setPatient] = useState(null)
  const [rows, setRows] = useState(emptyRows)
  const [note, setNote] = useState(defaultNote)
  const [receiptNo, setReceiptNo] = useState(() => receiptSeq)
  const [toast, setToast] = useState('')
  const [toastOpen, setToastOpen] = useState(false)

  const visitDate = useMemo(() => new Date(), [])

  const summary = useMemo(() => {
    const calc = rows.map(calcRow)
    return {
      subtotal: calc.reduce((s, r) => s + r.price, 0),
      discount: calc.reduce((s, r) => s + r.discount, 0),
      total: calc.reduce((s, r) => s + r.total, 0),
      invalid: calc.some((r) => r.invalid),
    }
  }, [rows])

  function selectPatient(p) {
    setPatient(p)
    setRows(p ? rowsFor(p) : emptyRows())
  }

  function updateRow(key, field, value) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, [field]: value } : r)))
  }

  function handleClear() {
    selectPatient(null)
    setNote(defaultNote)
  }

  function handlePrint() {
    setToast(`ส่งพิมพ์ใบเสร็จชั่วคราวเลขที่ ${receiptLabel} ยอด ${formatBaht(summary.total)} บาท แล้ว (mockup)`)
    setToastOpen(true)
    receiptSeq += 1
    setReceiptNo(receiptSeq)
  }

  const receiptLabel = `TR-${String(visitDate.getFullYear() + 543).slice(2)}-${String(receiptNo).padStart(6, '0')}`
  const canPrint = Boolean(patient) && summary.total > 0 && !summary.invalid

  return (
    <section className="panel finance-panel">
      <div className="doc-viewer">
        <div className="doc-toolbar fin-toolbar">
          <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
            ‹ เมนูหลัก
          </Button>

          <Autocomplete
            className="fin-patient"
            size="small"
            options={patients}
            value={patient}
            onChange={(_, p) => selectPatient(p)}
            filterOptions={(opts, { inputValue }) =>
              inputValue.trim() ? searchPatients(inputValue) : opts
            }
            getOptionLabel={(p) => `${p.hn} · ${fullName(p)}`}
            isOptionEqualToValue={(a, b) => a.hn === b.hn}
            noOptionsText="ไม่พบผู้ป่วย"
            renderOption={({ key, ...props }, p) => (
              <li key={key} {...props}>
                <span className="fin-opt-hn">{p.hn}</span>
                <span>{fullName(p)}</span>
                <span className="fin-opt-rights">{p.rights}</span>
              </li>
            )}
            renderInput={(params) => (
              <TextField {...params} label="เลือกผู้ป่วย (พิมพ์ HN หรือชื่อเพื่อค้นหา)" />
            )}
          />

          <span className="fin-total">
            ยอดสุทธิ <b>{formatBaht(summary.total)}</b> บาท
          </span>

          <Button color="inherit" onClick={handleClear} disabled={!patient}>
            ล้างข้อมูล
          </Button>
          {/* mockup: ไม่ได้สั่งพิมพ์จริง */}
          <Button
            variant="contained"
            color="secondary"
            onClick={handlePrint}
            disabled={!canPrint}
            className="doc-print-btn"
          >
            Print
          </Button>
        </div>

        <div className="doc-canvas">
          <div className="receipt-zoom">
            <ReceiptPreview
              patient={patient}
              visitDate={visitDate}
              receiptNo={receiptLabel}
              rows={rows}
              summary={summary}
              note={note}
              onNoteChange={setNote}
              onRowChange={updateRow}
            />
          </div>
        </div>
      </div>

      <Snackbar
        open={toastOpen}
        autoHideDuration={2800}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setToastOpen(false)}>
          {toast}
        </Alert>
      </Snackbar>
    </section>
  )
}
