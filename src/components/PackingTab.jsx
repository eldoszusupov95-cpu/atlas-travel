import { useState } from 'react'
import { DEFAULT_PACK, CAT_COLORS } from '../data/tours'
import s from './PackingTab.module.css'

function Modal({ title, onClose, onConfirm, children }) {
  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}><h3 className={s.modalTitle}>{title}</h3>{children}
        <div className={s.modalActions}><button className={s.btnGhost} onClick={onClose}>Отмена</button><button className={s.btnPrimary} onClick={onConfirm}>Сохранить</button></div>
      </div>
    </div>
  )
}

export default function PackingTab({ addToast }) {
  const [items, setItems] = useState(DEFAULT_PACK)
  const [cat, setCat] = useState('Все')
  const [lim, setLim] = useState(23)
  const [show, setShow] = useState(false)
  const [f, setF] = useState({ name: '', category: 'Одежда', weight: '' })

  const filtered = cat === 'Все' ? items : items.filter(x => x.category === cat)
  const tw = items.reduce((s, x) => s + x.weight, 0)
  const pct = Math.min(100, (tw / lim) * 100)
  const barColor = pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : '#3b82f6'
  const checked = items.filter(x => x.checked).length

  const add = () => {
    if (!f.name) { addToast('Введите название', 'warn'); return }
    setItems(i => [...i, { ...f, id: Date.now(), checked: false, weight: Number(f.weight) || 0 }])
    setF({ name: '', category: 'Одежда', weight: '' })
    setShow(false)
    addToast('Вещь добавлена')
  }

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        <div className={s.card}>
          <div className={s.cardHeader}>
            <div className={s.cardTitle}>🎒 Список вещей</div>
            <button className={s.btnPrimary} onClick={() => setShow(true)}>+ Добавить</button>
          </div>
          <div className={s.catRow}>
            {['Все', ...Object.keys(CAT_COLORS)].map(c => (
              <button key={c} className={`${s.catChip} ${cat === c ? s.active : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <ul className={s.list}>
            {filtered.map(it => (
              <li key={it.id} className={`${s.item} ${it.checked ? s.done : ''}`}>
                <div
                  className={`${s.chk} ${it.checked ? s.chkDone : ''}`}
                  onClick={() => setItems(i => i.map(x => x.id === it.id ? { ...x, checked: !x.checked } : x))}
                >{it.checked && '✓'}</div>
                <div className={s.dot} style={{ background: CAT_COLORS[it.category] || '#64748b' }} />
                <span className={s.name}>{it.name}</span>
                <span className={s.wt}>{it.weight} кг</span>
                <button className={s.btnDel} onClick={() => { setItems(i => i.filter(x => x.id !== it.id)); addToast('Удалено') }}>✕</button>
              </li>
            ))}
          </ul>
          <div className={s.progress}>
            <div className={s.progressMeta}><span>Упаковано: {checked} / {items.length}</span><span>{Math.round(checked / Math.max(1, items.length) * 100)}%</span></div>
            <div className={s.bar}><div className={s.barFill} style={{ width: `${checked / Math.max(1, items.length) * 100}%`, background: '#3b82f6' }} /></div>
          </div>
        </div>

        <div className={s.sidebar}>
          <div className={s.card}>
            <div className={s.cardHeader}><div className={s.cardTitle}>⚖️ Контроль веса</div></div>
            <div className={s.limRow}>
              <label className={s.fl}>Лимит:</label>
              <input type="number" className={s.limInp} value={lim} min="5" max="50" onChange={e => setLim(Number(e.target.value))} />
              <span className={s.kg}>кг</span>
            </div>
            <div className={s.weightCenter}>
              <div className={s.weightVal} style={{ color: barColor }}>{tw.toFixed(2)}</div>
              <div className={s.weightSub}>кг из {lim} кг</div>
            </div>
            <div className={s.bar}><div className={s.barFill} style={{ width: `${pct}%`, background: barColor }} /></div>
            <div className={s.barMeta}><span>0</span><span style={{ color: barColor }}>{pct.toFixed(0)}%</span><span>{lim} кг</span></div>
            {pct > 90 && <div className={s.warn}>⚠️ Превышение! Убрать {(tw - lim).toFixed(2)} кг</div>}
            {pct <= 90 && tw > 0 && <div className={s.ok}>✓ Свободно {(lim - tw).toFixed(2)} кг</div>}
          </div>
          <div className={s.card}>
            <div className={s.cardHeader}><div className={s.cardTitle}>📦 По категориям</div></div>
            {Object.keys(CAT_COLORS).map(c => {
              const its = items.filter(x => x.category === c)
              const w = its.reduce((s, x) => s + x.weight, 0)
              if (!w) return null
              return (
                <div key={c} className={s.catRow2}>
                  <div className={s.catDot} style={{ background: CAT_COLORS[c] }} />
                  <span className={s.catName}>{c}</span>
                  <span className={s.catCnt}>{its.length} шт</span>
                  <span className={s.catW}>{w.toFixed(2)} кг</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {show && (
        <Modal title="Добавить вещь" onClose={() => setShow(false)} onConfirm={add}>
          <div className={s.fg}><label className={s.fl}>Название</label><input className={s.inp} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Что взять?" /></div>
          <div className={s.fg}><label className={s.fl}>Категория</label><select className={s.sel} value={f.category} onChange={e => setF({ ...f, category: e.target.value })}>{Object.keys(CAT_COLORS).map(c => <option key={c}>{c}</option>)}</select></div>
          <div className={s.fg}><label className={s.fl}>Вес (кг)</label><input type="number" step=".01" className={s.inp} value={f.weight} onChange={e => setF({ ...f, weight: e.target.value })} placeholder="0.5" /></div>
        </Modal>
      )}
    </div>
  )
}
