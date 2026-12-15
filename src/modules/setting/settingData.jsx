// ข้อมูล mock ของหน้า Setting: หมวด → กลุ่ม → ฟิลด์
// type: select | toggle | switch | slider | path | text | printer | action | info

const icon = (d) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
)

export const printers = [
  { name: 'HP LaserJet Pro M404 (OPD-01)', online: true },
  { name: 'Brother HL-L2370 (Ward 3)', online: true },
  { name: 'EPSON TM-T82 Slip 80mm', online: true },
  { name: 'Zebra GK420d Sticker', online: false },
  { name: 'Microsoft Print to PDF', online: true },
]

export const defaultValues = {
  language: 'ไทย',
  calendar: 'พ.ศ.',
  dateFormat: '15/12/2569',
  theme: 'Dark',
  fontScale: 100,
  startPage: 'เมนูหลัก',
  sound: true,

  docPrinter: 'HP LaserJet Pro M404 (OPD-01)',
  slipPrinter: 'EPSON TM-T82 Slip 80mm',
  stickerPrinter: 'Zebra GK420d Sticker',
  paperSize: 'A4',
  copies: 1,
  preview: true,

  dbEngine: 'SQLite (Offline)',
  dbPath: 'D:\\TH_HIS\\data\\his_offline.db',
  attachPath: 'D:\\TH_HIS\\attachments',
  backupAuto: true,
  backupEvery: 'ทุกวัน 23:00',
  backupPath: 'E:\\Backup\\TH_HIS',

  syncServer: 'https://his-central.example.local/api',
  hospitalCode: '10999',
  syncAuto: true,
  syncInterval: 15,

  autoLock: 10,
  auditLog: true,
  maskId: true,
}

export const sections = [
  {
    id: 'general',
    title: 'ทั่วไป',
    subtitle: 'ภาษา วันที่ การแสดงผล',
    description: 'ตั้งค่าภาษา รูปแบบวันที่ และการแสดงผลของโปรแกรม',
    icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>),
    groups: [
      {
        title: 'ภาษาและวันที่',
        fields: [
          { key: 'language', label: 'ภาษาของโปรแกรม', type: 'toggle', options: ['ไทย', 'English'] },
          { key: 'calendar', label: 'ปีปฏิทิน', type: 'toggle', options: ['พ.ศ.', 'ค.ศ.'] },
          { key: 'dateFormat', label: 'รูปแบบวันที่', type: 'select', options: ['15/12/2569', '15 ธ.ค. 2569', '2569-12-15'] },
        ],
      },
      {
        title: 'การแสดงผล',
        fields: [
          { key: 'theme', label: 'ธีม', type: 'toggle', options: ['Dark', 'Light', 'ตามระบบ'] },
          { key: 'fontScale', label: 'ขนาดตัวอักษร', type: 'slider', min: 80, max: 140, step: 10, suffix: '%' },
          { key: 'startPage', label: 'หน้าแรกหลังเข้าสู่ระบบ', type: 'select', options: ['เมนูหลัก', 'Patient', 'Pharmacy'] },
          { key: 'sound', label: 'เสียงแจ้งเตือน', hint: 'เล่นเสียงเมื่อมีคิวใหม่หรือแจ้งเตือนแพ้ยา', type: 'switch' },
        ],
      },
    ],
  },
  {
    id: 'printer',
    title: 'เครื่องพิมพ์',
    subtitle: 'เอกสาร ใบนำทาง สติกเกอร์',
    description: 'กำหนดเครื่องพิมพ์ที่ใช้กับเอกสารแต่ละประเภทของเครื่องนี้',
    icon: icon(<><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>),
    groups: [
      {
        title: 'เครื่องพิมพ์',
        fields: [
          { key: 'docPrinter', label: 'เอกสารทั่วไป (A4)', hint: 'ใบสั่งยา ผลแล็บ ใบรับรองแพทย์', type: 'printer' },
          { key: 'slipPrinter', label: 'ใบนำทาง / บัตรคิว', hint: 'เครื่องพิมพ์สลิป 80 มม.', type: 'printer' },
          { key: 'stickerPrinter', label: 'สติกเกอร์ฉลากยา / หลอดเลือด', type: 'printer' },
        ],
      },
      {
        title: 'ตัวเลือกการพิมพ์',
        fields: [
          { key: 'paperSize', label: 'ขนาดกระดาษเริ่มต้น', type: 'toggle', options: ['A4', 'A5', 'Letter'] },
          { key: 'copies', label: 'จำนวนสำเนา', type: 'slider', min: 1, max: 5, step: 1, suffix: ' ชุด' },
          { key: 'preview', label: 'แสดงตัวอย่างก่อนพิมพ์', type: 'switch' },
        ],
      },
    ],
  },
  {
    id: 'database',
    title: 'ฐานข้อมูล',
    subtitle: 'Path ฐานข้อมูล สำรองข้อมูล',
    description: 'ตำแหน่งฐานข้อมูลออฟไลน์ของเครื่องนี้ และการสำรองข้อมูล',
    icon: icon(<><ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" /><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" /></>),
    groups: [
      {
        title: 'การเชื่อมต่อ',
        fields: [
          { key: 'dbEngine', label: 'ชนิดฐานข้อมูล', type: 'select', options: ['SQLite (Offline)', 'PostgreSQL (LAN)', 'SQL Server (LAN)'] },
          { key: 'dbPath', label: 'Path ฐานข้อมูล', type: 'path' },
          { key: 'attachPath', label: 'โฟลเดอร์ไฟล์แนบ / เอกสาร PDF', type: 'path' },
          {
            label: 'สถานะ',
            type: 'action',
            status: { label: 'เชื่อมต่อแล้ว · 248 MB', color: 'success' },
            button: 'ทดสอบการเชื่อมต่อ',
            result: 'เชื่อมต่อฐานข้อมูลสำเร็จ (mockup)',
          },
        ],
      },
      {
        title: 'สำรองข้อมูล',
        fields: [
          { key: 'backupAuto', label: 'สำรองข้อมูลอัตโนมัติ', type: 'switch' },
          { key: 'backupEvery', label: 'ความถี่', type: 'select', options: ['ทุกวัน 23:00', 'ทุก 6 ชั่วโมง', 'ทุกสัปดาห์ (อาทิตย์)'] },
          { key: 'backupPath', label: 'ปลายทางสำรองข้อมูล', type: 'path' },
          {
            label: 'สำรองล่าสุด',
            hint: '14 ธ.ค. 2569 23:00 น.',
            type: 'action',
            button: 'สำรองข้อมูลตอนนี้',
            result: 'เริ่มสำรองข้อมูลแล้ว (mockup)',
          },
        ],
      },
    ],
  },
  {
    id: 'sync',
    title: 'การซิงก์ข้อมูล',
    subtitle: 'เชื่อมต่อเซิร์ฟเวอร์กลาง',
    description: 'ซิงก์ข้อมูลระหว่างเครื่องออฟไลน์กับเซิร์ฟเวอร์กลางของโรงพยาบาล',
    icon: icon(<><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9" /><path d="M18.5 3v4.5H14M5.5 21v-4.5H10" /></>),
    groups: [
      {
        title: 'เซิร์ฟเวอร์',
        fields: [
          { key: 'syncServer', label: 'URL เซิร์ฟเวอร์กลาง', type: 'text', mono: true },
          { key: 'hospitalCode', label: 'รหัสสถานพยาบาล (5 หลัก)', type: 'text', mono: true },
          { key: 'syncAuto', label: 'ซิงก์อัตโนมัติเมื่อออนไลน์', type: 'switch' },
          { key: 'syncInterval', label: 'รอบการซิงก์', type: 'slider', min: 5, max: 60, step: 5, suffix: ' นาที' },
          {
            label: 'สถานะ',
            hint: 'ซิงก์ล่าสุด 15 ธ.ค. 2569 04:30 น. · รอส่ง 12 รายการ',
            type: 'action',
            status: { label: 'ออฟไลน์', color: 'warning' },
            button: 'ซิงก์ตอนนี้',
            result: 'เริ่มซิงก์ข้อมูลแล้ว (mockup)',
          },
        ],
      },
    ],
  },
  {
    id: 'security',
    title: 'ความปลอดภัย',
    subtitle: 'ล็อกหน้าจอ บันทึกการใช้งาน',
    description: 'การป้องกันข้อมูลผู้ป่วยบนเครื่องนี้',
    icon: icon(<><rect x="4.5" y="10.5" width="15" height="10" rx="2" /><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" /></>),
    groups: [
      {
        title: 'การเข้าใช้งาน',
        fields: [
          { key: 'autoLock', label: 'ล็อกหน้าจออัตโนมัติเมื่อไม่ใช้งาน', type: 'slider', min: 5, max: 60, step: 5, suffix: ' นาที' },
          { key: 'auditLog', label: 'บันทึกประวัติการเข้าถึงข้อมูลผู้ป่วย (Audit log)', type: 'switch' },
          { key: 'maskId', label: 'ซ่อนเลขบัตรประชาชนบางส่วน', hint: 'แสดงเป็น 1-1020-xxxxx-xx-9', type: 'switch' },
        ],
      },
    ],
  },
  {
    id: 'about',
    title: 'เกี่ยวกับโปรแกรม',
    subtitle: 'เวอร์ชัน ใบอนุญาต',
    description: 'ข้อมูลเวอร์ชันและเครื่องที่ติดตั้ง',
    icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.01" /></>),
    groups: [
      {
        title: 'TH Offline HIS',
        fields: [
          { label: 'เวอร์ชัน', type: 'info', value: '0.1.0 (Demo)' },
          { label: 'Build', type: 'info', value: '2026.12.15-a', mono: true },
          { label: 'รหัสเครื่อง', type: 'info', value: 'WS-OPD-01 · 3F9A-21C7', mono: true },
          { label: 'ใบอนุญาต', type: 'info', value: 'Demo License — หมดอายุ 31 ธ.ค. 2570' },
          {
            label: 'อัปเดตโปรแกรม',
            type: 'action',
            status: { label: 'เป็นเวอร์ชันล่าสุด', color: 'success' },
            button: 'ตรวจสอบอัปเดต',
            result: 'ไม่พบอัปเดตใหม่ (mockup)',
          },
        ],
      },
    ],
  },
]
