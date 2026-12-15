// ข้อมูล mock สำหรับหน้าใบเสร็จชั่วคราว (Financial)

export const hospital = {
  name: 'โรงพยาบาลตัวอย่าง',
  nameEn: 'Demo Hospital',
  address: '123 ถ.สุขภาพดี แขวงทุ่งพญาไท เขตราชเทวี กรุงเทพฯ 10400',
  phone: '02-000-1234',
  taxId: '0-9940-00123-45-6',
}

// หมวดค่าใช้จ่ายหลัก (หมวดละ 1 แถว) — แถวที่ title ว่างไว้ให้กรอกเอง
export const chargeCategories = [
  { key: 'service', title: 'ค่าบริการทางการแพทย์' },
  { key: 'lab', title: 'ค่าตรวจทางห้องปฏิบัติการ (Lab)' },
  { key: 'xray', title: 'ค่าเอกซเรย์ (X-Ray)' },
  { key: 'special', title: 'ค่าตรวจพิเศษ' },
  { key: 'drug', title: 'ค่ายาและเวชภัณฑ์' },
  { key: 'other1', title: '' },
  { key: 'other2', title: '' },
]

// ค่าใช้จ่ายตัวอย่างของแต่ละ HN (ใส่ให้อัตโนมัติเมื่อเลือกคนไข้)
export const chargesByHn = {
  6700001: { service: '150', lab: '1560', xray: '450', drug: '293' },
  6700002: { service: '150', lab: '480', drug: '120' },
  6700003: { service: '150', lab: '920', special: '1800', drug: '865', discount: { lab: '10' } },
  6700004: { service: '100', xray: '350', drug: '185' },
}

export const defaultNote =
  'ใบเสร็จชั่วคราวนี้ใช้เป็นหลักฐานการชำระเงินชั่วคราวเท่านั้น โปรดนำมาแลกใบเสร็จรับเงินฉบับจริงภายใน 30 วัน'

// ---------- แปลงจำนวนเงินเป็นข้อความภาษาไทย ----------
const DIGITS = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า']
const PLACES = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน']

function readInt(n) {
  if (n === 0) return ''
  if (n >= 1_000_000) {
    return readInt(Math.floor(n / 1_000_000)) + 'ล้าน' + readInt(n % 1_000_000)
  }
  const s = String(n)
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const d = Number(s[i])
    const pos = s.length - i - 1
    if (d === 0) continue
    if (pos === 1 && d === 1) out += 'สิบ'
    else if (pos === 1 && d === 2) out += 'ยี่สิบ'
    else if (pos === 0 && d === 1 && s.length > 1) out += 'เอ็ด'
    else out += DIGITS[d] + PLACES[pos]
  }
  return out
}

export function bahtText(amount) {
  const satang = Math.round(amount * 100)
  const baht = Math.floor(satang / 100)
  const st = satang % 100
  if (satang === 0) return 'ศูนย์บาทถ้วน'
  return (baht ? readInt(baht) + 'บาท' : '') + (st ? readInt(st) + 'สตางค์' : 'ถ้วน')
}

const num = (v) => {
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : 0
}

// คำนวณยอดของแต่ละแถว (ส่วนลดเป็น %)
export function calcRow(row) {
  const price = num(row.price)
  const pct = Math.min(100, Math.max(0, num(row.discount)))
  const discount = Math.round(price * pct) / 100
  return { price, discount, total: price - discount, invalid: num(row.discount) > 100 }
}

