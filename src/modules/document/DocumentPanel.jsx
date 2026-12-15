import { useEffect, useMemo, useRef, useState } from 'react'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { documentTree, allDocuments, allFolderIds } from '../../data/documents.js'
import DocTree from './DocTree.jsx'
import PdfPreview from './PdfPreview.jsx'

const MIN_CHARS = 3
const ZOOM_DEFAULT = 200
const ZOOM_MIN = 50
const ZOOM_MAX = 400
const ZOOM_STEP = 25

// กรอง tree ให้เหลือเฉพาะเอกสารที่ชื่อมีคำค้น (และ folder ที่มีเอกสารนั้น)
function filterTree(tree, q) {
  const needle = q.toLowerCase()
  return tree
    .map((root) => ({
      ...root,
      children: root.children
        .map((cat) => ({
          ...cat,
          children: cat.children.filter((d) => d.name.toLowerCase().includes(needle)),
        }))
        .filter((cat) => cat.children.length),
    }))
    .filter((root) => root.children.length)
}

export default function DocumentPanel({ onBack }) {
  const first = allDocuments[0]
  const [expanded, setExpanded] = useState(() => new Set(['opd', 'opd-rx']))
  const [selectedId, setSelectedId] = useState(first.id)
  const [query, setQuery] = useState('')
  const [zoom, setZoom] = useState(ZOOM_DEFAULT)
  const [printed, setPrinted] = useState(false)

  const searching = query.trim().length >= MIN_CHARS
  const q = query.trim()
  const visibleTree = useMemo(() => (searching ? filterTree(documentTree, q) : documentTree), [searching, q])
  const matchCount = searching ? visibleTree.reduce((n, r) => n + r.children.reduce((m, c) => m + c.children.length, 0), 0) : null

  // ระหว่างค้นหา เปิดทุก folder ที่เหลืออยู่ให้เห็นผลลัพธ์
  const effectiveExpanded = searching ? new Set(allFolderIds) : expanded

  const selectedDoc = allDocuments.find((d) => d.id === selectedId)

  function toggle(id) {
    if (searching) return
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const changeZoom = (delta) =>
    setZoom((z) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z + delta)))

  // Ctrl + scroll เพื่อซูม (ต้องเป็น listener แบบ non-passive จึงกันการซูมของ browser ได้)
  const canvasRef = useRef(null)
  useEffect(() => {
    const el = canvasRef.current
    function onWheel(e) {
      if (!e.ctrlKey) return
      e.preventDefault()
      changeZoom(e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <section className="panel document-panel">
      {/* ---------- ซ้าย (35): directory tree ---------- */}
      <aside className="doc-side">
        <div className="doc-side-head">
          <Button variant="outlined" color="inherit" onClick={onBack} className="back-btn">
            ‹ เมนูหลัก
          </Button>
          <div className="doc-tree-actions">
            <Button size="small" color="inherit" onClick={() => setExpanded(new Set(allFolderIds))} disabled={searching}>
              ⊞ Expand
            </Button>
            <Button size="small" color="inherit" onClick={() => setExpanded(new Set())} disabled={searching}>
              ⊟ Collapse
            </Button>
          </div>
        </div>

        <TextField
          size="small"
          fullWidth
          label="ค้นหาชื่อเอกสาร (อย่างน้อย 3 ตัวอักษร)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          helperText={
            searching
              ? `พบ ${matchCount} เอกสาร`
              : query.trim()
                ? `พิมพ์อีก ${MIN_CHARS - query.trim().length} ตัวอักษร`
                : ' '
          }
        />

        <div className="doc-tree-wrap">
          {visibleTree.length ? (
            <DocTree
              tree={visibleTree}
              expanded={effectiveExpanded}
              onToggle={toggle}
              selectedId={selectedId}
              onSelect={setSelectedId}
              query={searching ? q : ''}
            />
          ) : (
            <p className="doc-empty">ไม่พบเอกสารที่ชื่อมี “{q}”</p>
          )}
        </div>
      </aside>

      {/* ---------- ขวา (65): ตัวอย่าง PDF ---------- */}
      <div className="doc-viewer">
        <div className="doc-toolbar">
          <span className="doc-name" title={selectedDoc.name}>
            {selectedDoc.name}
          </span>
          <div className="zoom-ctrl">
            <Tooltip title="ซูมออก">
              <span>
                <IconButton size="small" onClick={() => changeZoom(-ZOOM_STEP)} disabled={zoom <= ZOOM_MIN}>
                  −
                </IconButton>
              </span>
            </Tooltip>
            <button type="button" className="zoom-value" onClick={() => setZoom(ZOOM_DEFAULT)} title="รีเซ็ตเป็น 200%">
              {zoom}%
            </button>
            <Tooltip title="ซูมเข้า">
              <span>
                <IconButton size="small" onClick={() => changeZoom(ZOOM_STEP)} disabled={zoom >= ZOOM_MAX}>
                  +
                </IconButton>
              </span>
            </Tooltip>
          </div>
          {/* mockup: ไม่ได้สั่งพิมพ์จริง */}
          <Button variant="contained" color="secondary" onClick={() => setPrinted(true)} className="doc-print-btn">
            Print
          </Button>
        </div>

        <div className="doc-canvas" ref={canvasRef}>
          <div className="pdf-zoom" style={{ '--z': zoom / 100 }}>
            <PdfPreview doc={selectedDoc} />
          </div>
        </div>
      </div>

      <Snackbar
        open={printed}
        autoHideDuration={2500}
        onClose={() => setPrinted(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setPrinted(false)}>
          ส่งพิมพ์ “{selectedDoc.name}” แล้ว (mockup)
        </Alert>
      </Snackbar>
    </section>
  )
}
