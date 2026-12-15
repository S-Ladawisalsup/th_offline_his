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

// ---------- Pharmacy ----------
// price = ราคาต่อหน่วย, defaultQty/defaultUsage = ค่าเริ่มต้นเมื่อ Add
const pharmacyCatalog = [
  { code: 'PARA500', name: 'Paracetamol 500 mg', unit: 'เม็ด', price: 1, defaultQty: 20, defaultUsage: 'รับประทานครั้งละ 1-2 เม็ด ทุก 4-6 ชั่วโมง เวลาปวดหรือมีไข้' },
  { code: 'IBU400', name: 'Ibuprofen 400 mg', unit: 'เม็ด', price: 2, defaultQty: 15, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง หลังอาหารทันที' },
  { code: 'AMOX500', name: 'Amoxicillin 500 mg', unit: 'แคปซูล', price: 3, defaultQty: 21, defaultUsage: 'รับประทานครั้งละ 1 แคปซูล วันละ 3 ครั้ง หลังอาหาร จนหมด' },
  { code: 'AUGM1G', name: 'Amoxicillin/Clavulanate 1 g', unit: 'เม็ด', price: 25, defaultQty: 14, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็น จนหมด' },
  { code: 'AZI250', name: 'Azithromycin 250 mg', unit: 'เม็ด', price: 15, defaultQty: 6, defaultUsage: 'วันแรก 2 เม็ด วันต่อมาวันละ 1 เม็ด ก่อนอาหาร 1 ชั่วโมง' },
  { code: 'CPM4', name: 'Chlorpheniramine 4 mg', unit: 'เม็ด', price: 0.5, defaultQty: 15, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง หลังอาหาร (อาจทำให้ง่วง)' },
  { code: 'CETI10', name: 'Cetirizine 10 mg', unit: 'เม็ด', price: 2, defaultQty: 10, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนนอน' },
  { code: 'OME20', name: 'Omeprazole 20 mg', unit: 'แคปซูล', price: 3, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 แคปซูล วันละ 1 ครั้ง ก่อนอาหารเช้า 30 นาที' },
  { code: 'ANTACID', name: 'Aluminium/Magnesium Hydroxide Suspension 240 mL', unit: 'ขวด', price: 35, defaultQty: 1, defaultUsage: 'รับประทานครั้งละ 1-2 ช้อนโต๊ะ หลังอาหารและก่อนนอน' },
  { code: 'DOMP10', name: 'Domperidone 10 mg', unit: 'เม็ด', price: 1.5, defaultQty: 15, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง ก่อนอาหาร 15-30 นาที' },
  { code: 'ORS', name: 'Oral Rehydration Salt (ORS)', unit: 'ซอง', price: 3, defaultQty: 10, defaultUsage: 'ละลายน้ำต้มสุก 250 mL จิบบ่อยๆ แทนน้ำ' },
  { code: 'AMLO5', name: 'Amlodipine 5 mg', unit: 'เม็ด', price: 1, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า' },
  { code: 'ENAL5', name: 'Enalapril 5 mg', unit: 'เม็ด', price: 1, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า' },
  { code: 'LOSA50', name: 'Losartan 50 mg', unit: 'เม็ด', price: 3, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า' },
  { code: 'MET500', name: 'Metformin 500 mg', unit: 'เม็ด', price: 1, defaultQty: 60, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็น' },
  { code: 'GLIP5', name: 'Glipizide 5 mg', unit: 'เม็ด', price: 1, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนอาหารเช้า 30 นาที' },
  { code: 'SIMVA20', name: 'Simvastatin 20 mg', unit: 'เม็ด', price: 1.5, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนนอน' },
  { code: 'ATOR40', name: 'Atorvastatin 40 mg', unit: 'เม็ด', price: 6, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนนอน' },
  { code: 'ASA81', name: 'Aspirin 81 mg', unit: 'เม็ด', price: 0.5, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้าทันที' },
  { code: 'SALBU-MDI', name: 'Salbutamol Inhaler 100 mcg/dose', unit: 'หลอด', price: 120, defaultQty: 1, defaultUsage: 'สูดครั้งละ 2 พัฟ เวลามีอาการหอบเหนื่อย ห่างกันอย่างน้อย 4 ชั่วโมง' },
  { code: 'BUDE-MDI', name: 'Budesonide Inhaler 200 mcg/dose', unit: 'หลอด', price: 350, defaultQty: 1, defaultUsage: 'สูดครั้งละ 1 พัฟ วันละ 2 ครั้ง เช้า-เย็น บ้วนปากหลังใช้' },
  { code: 'DEXTRO', name: 'Dextromethorphan 15 mg', unit: 'เม็ด', price: 1, defaultQty: 15, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง หลังอาหาร เวลาไอ' },
  { code: 'TA-CRM', name: 'Triamcinolone 0.1% Cream 5 g', unit: 'หลอด', price: 20, defaultQty: 1, defaultUsage: 'ทาบางๆ บริเวณที่เป็น วันละ 2 ครั้ง เช้า-เย็น' },
  { code: 'VITB-CO', name: 'Vitamin B Complex', unit: 'เม็ด', price: 0.5, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า' },
  { code: 'FESO4', name: 'Ferrous Sulfate 200 mg', unit: 'เม็ด', price: 0.5, defaultQty: 30, defaultUsage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า' },
]

// วิธีใช้ที่พบบ่อย (ตัวเลือกในช่องวิธีใช้ แต่พิมพ์เองได้)
export const usagePresets = [
  'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า',
  'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนนอน',
  'รับประทานครั้งละ 1 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็น',
  'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง หลังอาหาร',
  'รับประทานครั้งละ 1 เม็ด วันละ 3 ครั้ง ก่อนอาหาร 30 นาที',
  'รับประทานครั้งละ 1-2 เม็ด ทุก 4-6 ชั่วโมง เวลาปวดหรือมีไข้',
  'รับประทานครั้งละ 2 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็น',
  'สูดครั้งละ 2 พัฟ เวลามีอาการ',
  'ทาบางๆ บริเวณที่เป็น วันละ 2 ครั้ง เช้า-เย็น',
]

const pharmacyDepartments = [
  { id: 'opd-pharm', name: 'ห้องจ่ายยาผู้ป่วยนอก (OPD)' },
  { id: 'ipd-pharm', name: 'ห้องจ่ายยาผู้ป่วยใน (IPD)' },
  { id: 'er-pharm', name: 'ห้องจ่ายยาฉุกเฉิน (ER)' },
  { id: 'store', name: 'คลังเวชภัณฑ์' },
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
  pharmacy: {
    catalog: pharmacyCatalog,
    departments: pharmacyDepartments,
    minChars: 1,
    withDosage: true, // มีช่องจำนวน (Qty) และวิธีใช้ในแต่ละแถว
    searchLabel: 'ค้นหายา (Code หรือ ชื่อยา)',
    nameHeader: 'ชื่อยา / วิธีใช้',
    emptyText: 'ยังไม่มีรายการ — ค้นหายาด้านบนแล้วกด Add',
    noOptionsText: 'ไม่พบรายการยา',
    printText: 'ส่งพิมพ์ใบสั่งยาแล้ว (mockup)',
  },
}
