function formatThaiDateTime(date) {
  return date.toLocaleString('th-TH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function UserInfoBar({ user }) {
  const fields = [
    { label: 'รหัสพนักงาน', value: user.employeeId },
    { label: 'แผนก', value: user.department },
    { label: 'ตำแหน่ง', value: user.position },
    { label: 'เข้าใช้งาน', value: formatThaiDateTime(user.loginAt) },
  ]

  return (
    <header className="user-bar">
      <div className="user-avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </div>
      <div className="user-name">
        <span className="user-label">ผู้ใช้งาน</span>
        <strong>{user.name}</strong>
      </div>
      <dl className="user-fields">
        {fields.map((f) => (
          <div key={f.label} className="user-field">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
