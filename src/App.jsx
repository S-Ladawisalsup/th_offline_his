import UserInfoBar from './components/UserInfoBar.jsx'
import MenuGrid from './components/MenuGrid.jsx'

// ข้อมูลผู้ใช้ตัวอย่าง (mock) — ภายหลังจะดึงจากระบบ login
const currentUser = {
  name: 'สมชาย ใจดี',
  employeeId: 'EMP-00123',
  department: 'แผนกผู้ป่วยนอก (OPD)',
  position: 'พยาบาลวิชาชีพ',
  loginAt: new Date(),
}

export default function App() {
  return (
    <div className="stage">
      <main className="screen">
        <UserInfoBar user={currentUser} />
        <MenuGrid />
      </main>
    </div>
  )
}
