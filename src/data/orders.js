// ข้อมูล mock สำหรับหน้าสั่งตรวจ (Lab / X-Ray / Special Examination)
// แต่ละรายการ: code, ชื่อ, unit, ราคา (บาท)

export function formatBaht(n) {
  return n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// ค้นหาจาก code หรือชื่อ (บางส่วน ไม่สนตัวพิมพ์เล็ก/ใหญ่)
export function searchCatalog(catalog, query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return catalog.filter(
    (i) => i.code.toLowerCase().includes(q) || i.name.toLowerCase().includes(q),
  )
}

// ---------- Lab ----------
const labCatalog = [
  { code: 'CBC', name: 'Complete Blood Count', unit: 'test', price: 120 },
  { code: 'HB', name: 'Hemoglobin', unit: 'g/dL', price: 50 },
  { code: 'HCT', name: 'Hematocrit', unit: '%', price: 50 },
  { code: 'PLT', name: 'Platelet Count', unit: 'cells/µL', price: 60 },
  { code: 'ESR', name: 'Erythrocyte Sedimentation Rate', unit: 'mm/hr', price: 80 },
  { code: 'FBS', name: 'Fasting Blood Sugar', unit: 'mg/dL', price: 60 },
  { code: 'HBA1C', name: 'Hemoglobin A1c', unit: '%', price: 250 },
  { code: 'BUN', name: 'Blood Urea Nitrogen', unit: 'mg/dL', price: 70 },
  { code: 'CR', name: 'Creatinine', unit: 'mg/dL', price: 70 },
  { code: 'EGFR', name: 'Estimated GFR', unit: 'mL/min/1.73m²', price: 40 },
  { code: 'NA', name: 'Sodium (Na)', unit: 'mmol/L', price: 80 },
  { code: 'K', name: 'Potassium (K)', unit: 'mmol/L', price: 80 },
  { code: 'CHOL', name: 'Total Cholesterol', unit: 'mg/dL', price: 80 },
  { code: 'TG', name: 'Triglyceride', unit: 'mg/dL', price: 80 },
  { code: 'HDL', name: 'HDL Cholesterol', unit: 'mg/dL', price: 100 },
  { code: 'LDL', name: 'LDL Cholesterol (Direct)', unit: 'mg/dL', price: 150 },
  { code: 'AST', name: 'Aspartate Aminotransferase (SGOT)', unit: 'U/L', price: 80 },
  { code: 'ALT', name: 'Alanine Aminotransferase (SGPT)', unit: 'U/L', price: 80 },
  { code: 'ALP', name: 'Alkaline Phosphatase', unit: 'U/L', price: 80 },
  { code: 'UA', name: 'Uric Acid', unit: 'mg/dL', price: 70 },
  { code: 'TSH', name: 'Thyroid Stimulating Hormone', unit: 'µIU/mL', price: 300 },
  { code: 'FT4', name: 'Free T4', unit: 'ng/dL', price: 300 },
  { code: 'UAA', name: 'Urinalysis', unit: 'test', price: 60 },
  { code: 'STOOL', name: 'Stool Examination', unit: 'test', price: 60 },
  { code: 'HBSAG', name: 'Hepatitis B Surface Antigen', unit: 'test', price: 180 },
  { code: 'HIV', name: 'Anti-HIV', unit: 'test', price: 200 },
  { code: 'PT', name: 'Prothrombin Time / INR', unit: 'sec', price: 150 },
  { code: 'TROPT', name: 'Troponin T (High Sensitive)', unit: 'ng/L', price: 600 },
]

const labDepartments = [
  { id: 'central', name: 'ห้องปฏิบัติการกลาง (Central Lab)' },
  { id: 'er-lab', name: 'ห้องปฏิบัติการฉุกเฉิน (ER Lab)' },
  { id: 'opd-lab', name: 'ห้องเจาะเลือด OPD' },
  { id: 'micro', name: 'จุลชีววิทยา (Microbiology)' },
  { id: 'blood-bank', name: 'ธนาคารเลือด (Blood Bank)' },
]

// ---------- X-Ray ----------
const xrayCatalog = [
  { code: 'CXR-PA', name: 'Chest X-Ray PA upright', unit: 'film', price: 170 },
  { code: 'CXR-LAT', name: 'Chest X-Ray Lateral', unit: 'film', price: 170 },
  { code: 'KUB', name: 'Plain KUB (Abdomen supine)', unit: 'film', price: 200 },
  { code: 'ABD-ACUTE', name: 'Acute Abdomen Series', unit: 'study', price: 450 },
  { code: 'CS-AP-LAT', name: 'Cervical Spine AP/Lateral', unit: 'study', price: 340 },
  { code: 'LS-AP-LAT', name: 'Lumbosacral Spine AP/Lateral', unit: 'study', price: 340 },
  { code: 'KNEE', name: 'Knee AP/Lateral', unit: 'study', price: 300 },
  { code: 'HAND', name: 'Hand AP/Oblique', unit: 'study', price: 260 },
  { code: 'SKULL', name: 'Skull AP/Lateral', unit: 'study', price: 300 },
  { code: 'PNS', name: 'Paranasal Sinuses (Waters view)', unit: 'film', price: 200 },
  { code: 'MAMMO', name: 'Mammogram both breasts', unit: 'study', price: 1500 },
  { code: 'US-UA', name: 'Ultrasound Upper Abdomen', unit: 'study', price: 1200 },
  { code: 'US-WA', name: 'Ultrasound Whole Abdomen', unit: 'study', price: 1800 },
  { code: 'US-THY', name: 'Ultrasound Thyroid', unit: 'study', price: 1200 },
  { code: 'CT-BRAIN', name: 'CT Brain (Non-contrast)', unit: 'study', price: 3500 },
  { code: 'CT-CHEST', name: 'CT Chest with contrast', unit: 'study', price: 6500 },
  { code: 'CT-WA', name: 'CT Whole Abdomen with contrast', unit: 'study', price: 7500 },
  { code: 'MRI-BRAIN', name: 'MRI Brain', unit: 'study', price: 9000 },
  { code: 'MRI-LS', name: 'MRI Lumbosacral Spine', unit: 'study', price: 9000 },
  { code: 'BMD', name: 'Bone Mineral Density (DEXA)', unit: 'study', price: 1200 },
]

const xrayDepartments = [
  { id: 'general-xray', name: 'รังสีวินิจฉัยทั่วไป (General X-Ray)' },
  { id: 'ultrasound', name: 'ห้องอัลตราซาวด์ (Ultrasound)' },
  { id: 'ct', name: 'ห้อง CT Scan' },
  { id: 'mri', name: 'ห้อง MRI' },
  { id: 'mammo', name: 'ห้องเอกซเรย์เต้านม (Mammogram)' },
]

// ---------- Special Examination ----------
const specialCatalog = [
  { code: 'EKG', name: 'Electrocardiogram 12 leads', unit: 'ครั้ง', price: 200 },
  { code: 'ECHO', name: 'Echocardiography', unit: 'ครั้ง', price: 2500 },
  { code: 'EST', name: 'Exercise Stress Test', unit: 'ครั้ง', price: 3000 },
  { code: 'HOLTER', name: 'Holter Monitoring 24 hr', unit: 'ครั้ง', price: 3500 },
  { code: 'ABI', name: 'Ankle Brachial Index', unit: 'ครั้ง', price: 800 },
  { code: 'EGD', name: 'Esophagogastroduodenoscopy', unit: 'ครั้ง', price: 5000 },
  { code: 'COLONO', name: 'Colonoscopy', unit: 'ครั้ง', price: 8000 },
  { code: 'SPIRO', name: 'Spirometry (Pulmonary Function Test)', unit: 'ครั้ง', price: 600 },
  { code: 'EEG', name: 'Electroencephalography', unit: 'ครั้ง', price: 2000 },
  { code: 'EMG', name: 'Electromyography / NCS', unit: 'ครั้ง', price: 3500 },
  { code: 'AUDIO', name: 'Audiometry', unit: 'ครั้ง', price: 400 },
  { code: 'TYMP', name: 'Tympanometry', unit: 'ครั้ง', price: 300 },
  { code: 'VA', name: 'Visual Acuity & Eye Exam', unit: 'ครั้ง', price: 250 },
  { code: 'FUNDUS', name: 'Fundus Photography', unit: 'ครั้ง', price: 500 },
  { code: 'SLEEP', name: 'Polysomnography (Sleep Test)', unit: 'ครั้ง', price: 9000 },
  { code: 'CIMT', name: 'Carotid Intima-Media Thickness', unit: 'ครั้ง', price: 1500 },
]

const specialDepartments = [
  { id: 'cardio', name: 'ห้องตรวจหัวใจ (Cardiology Lab)' },
  { id: 'endoscopy', name: 'ห้องส่องกล้อง (Endoscopy)' },
  { id: 'pulmo', name: 'ห้องตรวจสมรรถภาพปอด' },
  { id: 'neuro', name: 'ห้องตรวจระบบประสาท' },
  { id: 'ent-eye', name: 'ห้องตรวจหู คอ จมูก / ตา' },
]

// ---------- config ของแต่ละเมนู ----------
export const orderConfigs = {
  lab: {
    catalog: labCatalog,
    departments: labDepartments,
    minChars: 1, // code บางตัวสั้น เช่น K, NA
    searchLabel: 'ค้นหา Lab (Code หรือ ชื่อ Lab)',
    nameHeader: 'ชื่อ Lab',
    emptyText: 'ยังไม่มีรายการ — ค้นหา Lab ด้านบนแล้วกด Add',
    noOptionsText: 'ไม่พบรายการ Lab',
    printText: 'ส่งพิมพ์ใบสั่งตรวจ Lab แล้ว (mockup)',
  },
  xray: {
    catalog: xrayCatalog,
    departments: xrayDepartments,
    minChars: 1,
    searchLabel: 'ค้นหารายการ X-Ray (Code หรือ ชื่อรายการ)',
    nameHeader: 'ชื่อรายการ X-Ray',
    emptyText: 'ยังไม่มีรายการ — ค้นหารายการ X-Ray ด้านบนแล้วกด Add',
    noOptionsText: 'ไม่พบรายการ X-Ray',
    printText: 'ส่งพิมพ์ใบสั่งตรวจ X-Ray แล้ว (mockup)',
  },
  special: {
    catalog: specialCatalog,
    departments: specialDepartments,
    minChars: 1,
    searchLabel: 'ค้นหาการตรวจพิเศษ (Code หรือ ชื่อการตรวจ)',
    nameHeader: 'ชื่อการตรวจพิเศษ',
    emptyText: 'ยังไม่มีรายการ — ค้นหาการตรวจพิเศษด้านบนแล้วกด Add',
    noOptionsText: 'ไม่พบรายการตรวจพิเศษ',
    printText: 'ส่งพิมพ์ใบสั่งตรวจพิเศษแล้ว (mockup)',
  },
}
