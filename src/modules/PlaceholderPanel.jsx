import { icons } from '../components/icons.jsx'

export default function PlaceholderPanel({ menu, onBack }) {
  return (
    <section className={`panel placeholder-panel menu-${menu.id}`}>
      <span className="menu-icon">{icons[menu.id]}</span>
      <h2>{menu.title}</h2>
      <p>{menu.subtitle} — อยู่ระหว่างพัฒนา</p>
      <button type="button" className="text-btn" onClick={onBack}>
        ‹ กลับเมนูหลัก
      </button>
    </section>
  )
}
