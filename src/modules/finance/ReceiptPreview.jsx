import { useState } from 'react'
import { fullName } from '../../data/patients.js'
import { hospital, bahtText, calcRow } from '../../data/finance.js'
import { formatBaht } from '../../data/orders.js'

function thaiDate(d) {
  return d.toLocaleDateString('th-TH', { dateStyle: 'long' })
}

// อายุ ณ วันที่มารักษา (ปี + เดือน)
function ageText(birthIso, at) {
  const b = new Date(birthIso)
  let months = (at.getFullYear() - b.getFullYear()) * 12 + (at.getMonth() - b.getMonth())
  if (at.getDate() < b.getDate()) months -= 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return m ? `${y} ปี ${m} เดือน` : `${y} ปี`
}

// รับเฉพาะตัวเลขและจุดทศนิยม 1 จุด
const cleanNumber = (v) => v.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1')

// ช่องราคา: ระหว่างแก้ไขแสดงตัวเลขดิบ, เมื่อออกจากช่องแสดงทศนิยม 2 ตำแหน่ง (เช่น 1,560.00)
function PriceInput({ value, onChange }) {
  const [editing, setEditing] = useState(false)
  const shown = editing || value === '' ? value : formatBaht(parseFloat(value) || 0)
  return (
    <input
      className="rc-input num"
      inputMode="decimal"
      value={shown}
      placeholder="0.00"
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
      onChange={(e) => onChange(cleanNumber(e.target.value))}
    />
  )
}

function Field({ label, value }) {
  return (
    <div className="rc-field">
      <dt>{label}</dt>
      <dd>{value || <span className="rc-blank">—</span>}</dd>
    </div>
  )
}

// ใบเสร็จชั่วคราว ขนาด A5 แนวตั้ง — ทุกขนาดเป็น em (แสดงเท่ากับเอกสารซูม 200% ในเมนู Document)
export default function ReceiptPreview({
  patient,
  visitDate,
  receiptNo,
  rows,
  summary,
  note,
  onNoteChange,
  onRowChange,
}) {
  return (
    <article className="receipt-page">
      <header className="rc-head">
        <div className="pdf-logo rc-logo">H</div>
        <div className="rc-hospital">
          <strong>
            {hospital.name} <small>({hospital.nameEn})</small>
          </strong>
          <span>{hospital.address}</span>
          <span>
            โทร {hospital.phone} · เลขประจำตัวผู้เสียภาษี {hospital.taxId}
          </span>
        </div>
      </header>

      <div className="rc-title-row">
        <h1 className="rc-title">
          ใบเสร็จชั่วคราว
          <small>Temporary Receipt</small>
        </h1>
        <dl className="rc-docno">
          <div>
            <dt>เลขที่</dt>
            <dd>{receiptNo}</dd>
          </div>
          <div>
            <dt>วันที่</dt>
            <dd>{thaiDate(visitDate)}</dd>
          </div>
        </dl>
      </div>

      <dl className="rc-info">
        <Field label="HN" value={patient?.hn} />
        <Field label="วันที่มารักษา" value={patient && thaiDate(visitDate)} />
        <Field label="ชื่อ-สกุล" value={patient && fullName(patient)} />
        <Field label="เพศ" value={patient?.gender} />
        <Field label="อายุ" value={patient && ageText(patient.birthDate, visitDate)} />
        <Field label="สิทธิการรักษา" value={patient?.rights} />
      </dl>

      <table className="rc-table">
        <colgroup>
          <col style={{ width: '7%' }} />
          <col />
          <col style={{ width: '18%' }} />
          <col style={{ width: '13%' }} />
          <col style={{ width: '19%' }} />
        </colgroup>
        <thead>
          <tr>
            <th>#</th>
            <th>รายการ</th>
            <th className="num">ราคา (บาท)</th>
            <th className="num">ส่วนลด %</th>
            <th className="num">รวม (บาท)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const c = calcRow(r)
            return (
              <tr key={r.key}>
                <td className="center">{i + 1}</td>
                <td>
                  <input
                    className="rc-input"
                    value={r.title}
                    placeholder="(กรอกรายการ)"
                    onChange={(e) => onRowChange(r.key, 'title', e.target.value)}
                  />
                </td>
                <td>
                  <PriceInput value={r.price} onChange={(v) => onRowChange(r.key, 'price', v)} />
                </td>
                <td>
                  <input
                    className={c.invalid ? 'rc-input num invalid' : 'rc-input num'}
                    inputMode="decimal"
                    maxLength={5}
                    value={r.discount}
                    placeholder="0"
                    title={c.invalid ? 'ส่วนลดต้องไม่เกิน 100%' : undefined}
                    onChange={(e) => onRowChange(r.key, 'discount', cleanNumber(e.target.value))}
                  />
                </td>
                <td className="num">{c.price ? formatBaht(c.total) : ''}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="rc-summary">
        <p className="rc-words">
          <span>จำนวนเงิน (ตัวอักษร)</span>
          <b>({bahtText(summary.total)})</b>
        </p>
        <dl className="rc-sum">
          <div>
            <dt>รวมเงิน</dt>
            <dd>{formatBaht(summary.subtotal)}</dd>
          </div>
          <div>
            <dt>ส่วนลด</dt>
            <dd>{summary.discount ? `−${formatBaht(summary.discount)}` : formatBaht(0)}</dd>
          </div>
          <div className="grand">
            <dt>ยอดสุทธิ</dt>
            <dd>{formatBaht(summary.total)}</dd>
          </div>
        </dl>
      </div>

      <footer className="rc-foot">
        <label className="rc-note">
          <span>หมายเหตุ</span>
          <textarea rows={2} value={note} onChange={(e) => onNoteChange(e.target.value)} />
        </label>

        <div className="rc-signs">
          <div className="rc-sign">
            <div className="pdf-sign-line" />
            <span>(..........................................)</span>
            <small>ผู้ชำระเงิน</small>
          </div>
          <div className="rc-sign">
            <div className="pdf-sign-line" />
            <span>(..........................................)</span>
            <small>ผู้รับเงิน / เจ้าหน้าที่การเงิน</small>
          </div>
        </div>

        <div className="pdf-footer rc-bottom">
          <span>TH Offline HIS · พิมพ์จากระบบออฟไลน์</span>
          <span>ต้นฉบับ (สำหรับผู้ป่วย)</span>
        </div>
      </footer>
    </article>
  )
}
