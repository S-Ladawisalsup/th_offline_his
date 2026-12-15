import { fullName } from '../../data/patients.js'

// ใบนำทาง/บัตรคิว — แสดงเฉพาะตอนสั่งพิมพ์ (@media print)
export default function PrintSlip({ patient, counter, doctor, queue, printedAt }) {
  return (
    <div className="print-slip">
      <h1>ใบนำทางผู้ป่วย</h1>
      <div className="slip-queue">
        <span>หมายเลขคิว</span>
        <strong>{queue}</strong>
      </div>
      <table>
        <tbody>
          <tr><th>HN</th><td>{patient.hn}</td></tr>
          <tr><th>ชื่อ-สกุล</th><td>{fullName(patient)}</td></tr>
          <tr><th>สิทธิ</th><td>{patient.rights}</td></tr>
          <tr><th>จุดบริการ</th><td>{counter.name} ({counter.room})</td></tr>
          <tr><th>แพทย์</th><td>{doctor.name}</td></tr>
          <tr>
            <th>แพ้ยา</th>
            <td>{patient.drugAllergies.length ? patient.drugAllergies.join(', ') : 'ไม่มี'}</td>
          </tr>
        </tbody>
      </table>
      <p className="slip-time">
        พิมพ์เมื่อ {printedAt.toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })}
      </p>
    </div>
  )
}
