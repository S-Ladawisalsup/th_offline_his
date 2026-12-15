// ไอคอนสำหรับ directory tree
export function Chevron({ open }) {
  return (
    <svg className={`tree-chevron ${open ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function FolderIcon({ open }) {
  return open ? (
    <svg className="tree-icon folder" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v1" />
      <path d="M3 7v10a2 2 0 0 0 2 2h12.5a2 2 0 0 0 1.9-1.4L21.5 12a1.5 1.5 0 0 0-1.4-2H8.3a2 2 0 0 0-1.9 1.4L3 19" fill="currentColor" fillOpacity="0.15" />
    </svg>
  ) : (
    <svg className="tree-icon folder" viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

// ไอคอน PDF จำลอง: กระดาษพับมุม + ป้าย PDF สีแดง
export function PdfIcon() {
  return (
    <svg className="tree-icon pdf" viewBox="0 0 24 24">
      <path d="M6 2.5h8.5L19 7v13.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1z" fill="#e6edf5" />
      <path d="M14.5 2.5V7H19" fill="#b8c4d2" />
      <rect x="2.5" y="11" width="14" height="7.5" rx="1.5" fill="#e5483b" />
      <text x="9.5" y="16.8" textAnchor="middle" fontSize="5.2" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">PDF</text>
    </svg>
  )
}
