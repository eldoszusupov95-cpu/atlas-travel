import { useState } from 'react'
import s from './BudgetTab.module.css'

const CUR = '₽'

const DEFAULT_EXPENSES = [
  { id: 1, name: 'Авиабилеты туда-обратно', amount: 95000, category: 'Транспорт', color: '#3b82f6' },
  { id: 2, name: 'Отели (14 ночей)', amount: 85000, category: 'Жильё', color: '#8b5cf6' },
  { id: 3, name: 'JR Pass (поезда)', amount: 38000, category: 'Транспорт', color: '#06b6d4' },
  { id: 4, name: 'Питание', amount: 42000, category: 'Еда', color: '#f59e0b' },
  { id: 5, name: 'Музеи и экскурсии', amount: 22000, category: 'Развлечения', color: '#10b981' },
  { id: 6, name: 'Шопинг', amount: 30000, category: 'Прочее', color: '#64748b' },
]

function PieChart({ expenses, total }) {
  if (total === 0) return <circle cx="60" cy="60" r="50" fill="#1a2540" />
  let cum = -90
  return (
    <>
      {expenses.map((e, i) => {
        const pct = e.amount / total
        const angle = pct * 360
        const start = (cum * Math.PI) / 180
        const end = ((cum + angle) * Math.PI) / 180
        cum += angle
        const x1 = 60 + 50 * Math.cos(start), y1 = 60 + 50 * Math.sin(start)
        const x2 = 60 + 50 * Math.cos(end), y2 = 60 + 50 * Math.sin(end)
        return <path key={e.id} d={`M60,60 L${x1},${y1} A50,50,0,${angle > 180 ? 1 : 0},1,${x2},${y2} Z`} fill={e.color} opacity=".85" />
      })}
      <circle cx="60" cy="60" r="28" fill="#0a1020" />
      <text x="60" y="55" textAnchor="middle" fill="#93c5fd" fontSize="7" fontFamily="Syne">ИТОГО</text>
      <text x="60" y="67" textAnchor="middle" fill="#60a5fa" fontSize="9" fontWeight="bold" fontFamily="Syne">{(total / 1000).toFixed(0)}k</text>
    </>
  )
}

function Modal({ title, onClose, onConfirm, children }) {
  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}><h3 className={s.modalTitle}>{title}</h3>{children}
        <div className={s.modalActions}><button className={s.btnGhost} onClick={onClose}>Отмена</button><button className={s.btnPrimary} onClick={onConfirm}>Сохранить</button></div>
      </div>
    </div>
  )
}

export default function BudgetTab({ addToast, tripDays }) {
  const [exps, setExps] = useState(DEFAULT_EXPENSES)
  const [budget, setBudget] = useState(312000)
  const [show, setShow] = useState(false)
  const [f, setF] = useState({ name: '', amount: '', category: 'Транспорт', color: '#3b82f6' })

  const add = () => {
    if (!f.name || !f.amount) { addToast('Заполните поля', 'warn'); return }
    setExps(e => [...e, { ...f, id: Date.now(), amount: Number(f.amount) }])
    setF({ name: '', amount: '', category: 'Транспорт', color: '#3b82f6' })
    setShow(false)
    addToast('Расход добавлен')
  }

  const total = exps.reduce((s, e) => s + e.amount, 0)
  const rem = budget - total
  const pct = Math.min(100, (total / Math.max(1, budget)) * 100)

  return (
    <div className={s.wrap}>
      <div className={s.overview}>
        {[['Бюджет', `${budget.toLocaleString()} ${CUR}`, 'var(--blue-glow)'], ['Потрачено', `${total.toLocaleString()} ${CUR}`, '#f59e0b'], ['Остаток', `${rem.toLocaleString()} ${CUR}`, rem < 0 ? '#f87171' : '#34d399'], ['В день', tripDays > 0 ? `${Math.round(total / tripDays).toLocaleString()} ${CUR}` : '—', 'var(--ink)']].map(([l, v, c]) => (
          <div key={l} className={s.ovCard}><div className={s.ovLbl}>{l}</div><div className={s.ovVal} style={{ color: c }}>{v}</div></div>
        ))}
      </div>

      <div className={s.grid}>
        <div className={s.card}>
          <div className={s.cardHeader}>
            <div className={s.cardTitle}>💸 Расходы</div>
            <button className={s.btnPrimary} onClick={() => setShow(true)}>+ Добавить</button>
          </div>
          <div className={s.budgetRow}>
            <label className={s.fl}>Бюджет:</label>
            <input type="number" className={s.budgetInp} value={budget} onChange={e => setBudget(Number(e.target.value))} />
            <span className={s.cur}>{CUR}</span>
          </div>
          <div className={s.bar}><div className={s.barFill} style={{ width: `${pct}%`, background: rem < 0 ? '#ef4444' : '#3b82f6' }} /></div>
          <div className={s.barPct}>{pct.toFixed(1)}% бюджета</div>
          <table className={s.table}>
            <thead><tr><th>Статья</th><th>Категория</th><th>Сумма</th><th /></tr></thead>
            <tbody>
              {exps.map(e => (
                <tr key={e.id}>
                  <td><span className={s.dot} style={{ background: e.color }} />{e.name}</td>
                  <td className={s.catCell}>{e.category}</td>
                  <td className={s.amtCell}>{e.amount.toLocaleString()}</td>
                  <td><button className={s.btnDel} onClick={() => setExps(ex => ex.filter(x => x.id !== e.id))}>✕</button></td>
                </tr>
              ))}
              <tr className={s.totalRow}><td colSpan="2">Итого</td><td className={s.amtCell}>{total.toLocaleString()}</td><td /></tr>
            </tbody>
          </table>
        </div>

        <div className={s.card}>
          <div className={s.cardHeader}><div className={s.cardTitle}>🍕 Структура расходов</div></div>
          <div className={s.chartWrap}>
            <svg viewBox="0 0 120 120" width="180" height="180"><PieChart expenses={exps} total={total} /></svg>
          </div>
          <div className={s.legend}>
            {exps.map(e => (
              <div key={e.id} className={s.legendRow}>
                <div className={s.legendDot} style={{ background: e.color }} />
                <span className={s.legendName}>{e.name}</span>
                <span className={s.legendPct}>{total > 0 ? ((e.amount / total) * 100).toFixed(0) : 0}%</span>
                <span className={s.legendAmt}>{e.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {show && (
        <Modal title="Добавить расход" onClose={() => setShow(false)} onConfirm={add}>
          <div className={s.fg}><label className={s.fl}>Название</label><input className={s.inp} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Авиабилеты, отель..." /></div>
          <div className={s.fg}><label className={s.fl}>Сумма ({CUR})</label><input type="number" className={s.inp} value={f.amount} onChange={e => setF({ ...f, amount: e.target.value })} placeholder="0" /></div>
          <div className={s.row}>
            <div><label className={s.fl}>Категория</label><input className={s.inp} value={f.category} onChange={e => setF({ ...f, category: e.target.value })} placeholder="Транспорт" /></div>
            <div><label className={s.fl}>Цвет</label><input type="color" className={s.colorInp} value={f.color} onChange={e => setF({ ...f, color: e.target.value })} /></div>
          </div>
        </Modal>
      )}
    </div>
  )
}
