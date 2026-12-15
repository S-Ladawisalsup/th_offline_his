import { patients, fullName } from '../../data/patients.js'

// ผู้ป่วยตัวอย่างที่ใช้แสดงบนเอกสาร (mock)
const patient = patients[0]

function thaiDate(iso) {
  return new Date(iso).toLocaleDateString('th-TH', { dateStyle: 'long' })
}

function Content({ content }) {
  if (content.kind === 'table') {
    return (
      <table className="pdf-table">
        <thead>
          <tr>{content.columns.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {content.rows.map((r, i) => (
            <tr key={i}>{r.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    )
  }
  return content.paragraphs.map((p, i) => (
    <p key={i} className="pdf-para">{p}</p>
  ))
}

// หน้า PDF จำลอง (ขนาด A4) — ขนาดทั้งหมดเป็น em จึงซูมได้ด้วยการเปลี่ยน font-size
export default function PdfPreview({ doc }) {
  return (
    <article className="pdf-page">
      <header className="pdf-head">
        <div className="pdf-logo">H</div>
        <div>
          <strong>โรงพยาบาลตัวอย่าง (Demo Hospital)</strong>
          <span>ระบบเวชระเบียนออฟไลน์ · TH Offline HIS</span>
        </div>
        <div className="pdf-docno">
          เลขที่เอกสาร<br />
          <b>{doc.id.toUpperCase()}</b>
        </div>
      </header>

      <h1 className="pdf-title">{doc.title}</h1>

      <dl className="pdf-info">
        <div><dt>HN</dt><dd>{patient.hn}</dd></div>
        <div><dt>ชื่อ-สกุล</dt><dd>{fullName(patient)}</dd></div>
        <div><dt>วันที่</dt><dd>{thaiDate(doc.date)}</dd></div>
        <div><dt>สิทธิ</dt><dd>{patient.rights}</dd></div>
        <div><dt>แพ้ยา</dt><dd>{patient.drugAllergies.join(', ') || 'ไม่มี'}</dd></div>
        <div><dt>หน่วยงาน</dt><dd>{doc.path.join(' / ')}</dd></div>
      </dl>

      <section className="pdf-body">
        <Content content={doc.content} />
      </section>

      <footer className="pdf-sign">
        <div className="pdf-sign-line" />
        <span>({doc.doctor})</span>
        <small>ผู้บันทึก / ผู้รับรอง</small>
      </footer>

      <div className="pdf-footer">
        <span>{doc.name}</span>
        <span>หน้า 1 / 1</span>
      </div>
    </article>
  )
}
