// ข้อมูลผู้ป่วยตัวอย่าง (mock) สำหรับ demo
export const patients = [
  {
    hn: '6700001',
    prefix: 'นาย',
    firstName: 'ประเสริฐ',
    lastName: 'วงศ์ไทย',
    gender: 'ชาย',
    birthDate: '1975-04-12',
    citizenId: '1-1020-00456-78-9',
    phone: '081-234-5678',
    address: '99/12 ถ.พหลโยธิน แขวงสามเสนใน เขตพญาไท กรุงเทพฯ 10400',
    bloodGroup: 'O Rh+',
    rights: 'บัตรทอง (UC)',
    drugAllergies: ['Penicillin', 'Aspirin'],
    foodAllergies: ['กุ้ง'],
    chronicDiseases: ['ความดันโลหิตสูง', 'เบาหวานชนิดที่ 2'],
  },
  {
    hn: '6700002',
    prefix: 'นางสาว',
    firstName: 'วรรณา',
    lastName: 'สุขสวัสดิ์',
    gender: 'หญิง',
    birthDate: '1992-11-03',
    citizenId: '3-4501-00123-45-6',
    phone: '089-876-5432',
    address: '15 หมู่ 3 ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000',
    bloodGroup: 'A Rh+',
    rights: 'ประกันสังคม',
    drugAllergies: [],
    foodAllergies: ['ถั่วลิสง', 'นมวัว'],
    chronicDiseases: [],
  },
  {
    hn: '6700003',
    prefix: 'นาง',
    firstName: 'สมศรี',
    lastName: 'วงศ์ไทย',
    gender: 'หญิง',
    birthDate: '1950-02-28',
    citizenId: '3-1002-00987-65-4',
    phone: '02-123-4567',
    address: '99/12 ถ.พหลโยธิน แขวงสามเสนใน เขตพญาไท กรุงเทพฯ 10400',
    bloodGroup: 'B Rh+',
    rights: 'ข้าราชการ (เบิกจ่ายตรง)',
    drugAllergies: ['Sulfonamides'],
    foodAllergies: [],
    chronicDiseases: ['ไขมันในเลือดสูง'],
  },
  {
    hn: '6700004',
    prefix: 'ด.ช.',
    firstName: 'ภูมิ',
    lastName: 'ใจงาม',
    gender: 'ชาย',
    birthDate: '2017-07-19',
    citizenId: '1-5099-01234-56-7',
    phone: '086-555-1212',
    address: '7/1 ถ.ห้วยแก้ว ต.สุเทพ อ.เมือง จ.เชียงใหม่ 50200',
    bloodGroup: 'AB Rh-',
    rights: 'บัตรทอง (UC)',
    drugAllergies: [],
    foodAllergies: [],
    chronicDiseases: ['หอบหืด'],
  },
]

export function fullName(p) {
  return `${p.prefix}${p.firstName} ${p.lastName}`
}

// ค้นหาด้วย HN (ตรงตัว/ขึ้นต้น) หรือ ชื่อ/นามสกุล (บางส่วน)
export function searchPatients(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return patients.filter(
    (p) =>
      p.hn.startsWith(q) ||
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(q),
  )
}
