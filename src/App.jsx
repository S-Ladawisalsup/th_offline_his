import { useState } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import theme from './theme.js'
import UserInfoBar from './components/UserInfoBar.jsx'
import MenuGrid, { menus } from './components/MenuGrid.jsx'
import PatientPanel from './modules/patient/PatientPanel.jsx'
import DocumentPanel from './modules/document/DocumentPanel.jsx'
import OrderPanel from './modules/OrderPanel.jsx'
import SettingPanel from './modules/setting/SettingPanel.jsx'
import FinancePanel from './modules/finance/FinancePanel.jsx'
import PlaceholderPanel from './modules/PlaceholderPanel.jsx'

// ข้อมูลผู้ใช้ตัวอย่าง (mock) — ภายหลังจะดึงจากระบบ login
const currentUser = {
  name: 'สมชาย ใจดี',
  employeeId: 'EMP-00123',
  department: 'แผนกผู้ป่วยนอก (OPD)',
  position: 'พยาบาลวิชาชีพ',
  loginAt: new Date(),
}

// เมนูที่มีหน้าจอแล้ว
const modules = {
  patient: PatientPanel,
  document: DocumentPanel,
  // Lab / X-Ray / Special Examination / Pharmacy ใช้หน้าสั่งเดียวกัน ต่างกันที่รายการค้นหา (Pharmacy มี Qty + วิธีใช้)
  lab: (props) => <OrderPanel type="lab" {...props} />,
  xray: (props) => <OrderPanel type="xray" {...props} />,
  special: (props) => <OrderPanel type="special" {...props} />,
  pharmacy: (props) => <OrderPanel type="pharmacy" {...props} />,
  financial: FinancePanel,
  setting: SettingPanel,
}

export default function App() {
  const [activeId, setActiveId] = useState(null)
  const goHome = () => setActiveId(null)

  let content = <MenuGrid onSelect={setActiveId} />
  if (activeId) {
    const Module = modules[activeId]
    content = Module ? (
      <Module key={activeId} onBack={goHome} />
    ) : (
      <PlaceholderPanel menu={menus.find((m) => m.id === activeId)} onBack={goHome} />
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="stage">
        <main className="screen">
          <UserInfoBar user={currentUser} />
          {content}
        </main>
      </div>
    </ThemeProvider>
  )
}
