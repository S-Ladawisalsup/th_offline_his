import { Chevron, FolderIcon, PdfIcon } from './treeIcons.jsx'

// ไฮไลต์ส่วนของชื่อที่ตรงกับคำค้น
function Highlight({ text, query }) {
  if (!query) return text
  const i = text.toLowerCase().indexOf(query.toLowerCase())
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  )
}

function Folder({ node, level, expanded, onToggle, children, count }) {
  const open = expanded.has(node.id)
  return (
    <li role="treeitem" aria-expanded={open}>
      <button
        type="button"
        className={`tree-row level-${level}`}
        onClick={() => onToggle(node.id)}
      >
        <Chevron open={open} />
        <FolderIcon open={open} />
        <span className="tree-label">{node.name}</span>
        <span className="tree-count">{count}</span>
      </button>
      {open && <ul role="group">{children}</ul>}
    </li>
  )
}

export default function DocTree({ tree, expanded, onToggle, selectedId, onSelect, query }) {
  return (
    <ul className="doc-tree" role="tree">
      {tree.map((root) => (
        <Folder
          key={root.id}
          node={root}
          level={0}
          expanded={expanded}
          onToggle={onToggle}
          count={root.children.reduce((n, c) => n + c.children.length, 0)}
        >
          {root.children.map((cat) => (
            <Folder
              key={cat.id}
              node={cat}
              level={1}
              expanded={expanded}
              onToggle={onToggle}
              count={cat.children.length}
            >
              {cat.children.map((doc) => (
                <li key={doc.id} role="treeitem" aria-selected={doc.id === selectedId}>
                  <button
                    type="button"
                    className={`tree-row level-2 ${doc.id === selectedId ? 'selected' : ''}`}
                    onClick={() => onSelect(doc.id)}
                    title={doc.name}
                  >
                    <PdfIcon />
                    <span className="tree-label">
                      <Highlight text={doc.name} query={query} />
                    </span>
                  </button>
                </li>
              ))}
            </Folder>
          ))}
        </Folder>
      ))}
    </ul>
  )
}
