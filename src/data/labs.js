// รายการ Lab ตัวอย่าง (mock): code, ชื่อ, หน่วยผลตรวจ, ราคา (บาท)
export const labCatalog = [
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

export function searchLabs(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return labCatalog.filter(
    (l) => l.code.toLowerCase().includes(q) || l.name.toLowerCase().includes(q),
  )
}

// หน่วยงานที่ส่งตรวจ
export const labDepartments = [
  { id: 'central', name: 'ห้องปฏิบัติการกลาง (Central Lab)' },
  { id: 'er-lab', name: 'ห้องปฏิบัติการฉุกเฉิน (ER Lab)' },
  { id: 'opd-lab', name: 'ห้องเจาะเลือด OPD' },
  { id: 'micro', name: 'จุลชีววิทยา (Microbiology)' },
  { id: 'blood-bank', name: 'ธนาคารเลือด (Blood Bank)' },
]

export function formatBaht(n) {
  return n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
