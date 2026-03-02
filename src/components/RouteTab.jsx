import { useState } from 'react'
import { TYPE_LABELS } from '../data/tours'
import s from './RouteTab.module.css'

const CUR = '₽'
const TYPE_CLASS = { flight: s.tf, hotel: s.th, train: s.tt, bus: s.tb, car: s.tc }

function Modal({ title, onClose, onConfirm, children }) {
  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}>
        <h3 className={s.modalTitle}>{title}</h3>
        {children}
        <div className={s.modalActions}>
          <button className={s.btnGhost} onClick={onClose}>Отмена</button>
          <button className={s.btnPrimary} onClick={onConfirm}>Сохранить</button>
        </div>
      </div>
    </div>
  )
}

export default function RouteTab({ route, setRoute, addToast }) {
  const [show, setShow] = useState(false)
  const [f, setF] = useState({ from: '', to: '', type: 'flight', date: '', time: '', price: '', note: '' })

  const add = () => {
    if (!f.from || !f.to) { addToast('Укажите откуда и куда', 'warn'); return }
    setRoute(r => [...r, { ...f, id: Date.now(), price: Number(f.price) || 0 }])
    setF({ from: '', to: '', type: 'flight', date: '', time: '', price: '', note: '' })
    setShow(false)
    addToast('Остановка добавлена')
  }

  const total = route.reduce((s, r) => s + r.price, 0)

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        <div className={s.card}>
          <div className={s.cardHeader}>
            <div className={s.cardTitle}>🗺 Маршрут поездки</div>
            <button className={s.btnPrimary} onClick={() => setShow(true)}>+ Добавить</button>
          </div>
          {route.length === 0
            ? <div className={s.empty}><div>✈️</div><p>Маршрут пуст</p></div>
            : route.map((stop, i) => (
              <div key={stop.id}>
                <div className={s.stop}>
                  <div className={s.num}>{i + 1}</div>
                  <div className={s.stopContent}>
                    <div className={s.stopTitle}>{stop.from} → {stop.to}</div>
                    <div className={s.stopMeta}>
                      <span className={`${s.badge} ${TYPE_CLASS[stop.type]}`}>{TYPE_LABELS[stop.type]}</span>
                      {stop.date && <span>📅 {stop.date}</span>}
                      {stop.time && <span>🕐 {stop.time}</span>}
                      {stop.note && <span className={s.note}>{stop.note}</span>}
                    </div>
                    {stop.price > 0 && <div className={s.stopPrice}>{stop.price.toLocaleString()} {CUR}</div>}
                  </div>
                  <button className={s.btnDel} onClick={() => setRoute(r => r.filter(x => x.id !== stop.id))}>✕</button>
                </div>
                {i < route.length - 1 && <div className={s.connector} />}
              </div>
            ))
          }
          <div className={s.divider} />
          <div className={s.totalRow}>
            <span>Итого по маршруту</span>
            <span className={s.totalAmt}>{total.toLocaleString()} {CUR}</span>
          </div>
        </div>

        <div className={s.sidebar}>
          <div className={s.card}>
            <div className={s.cardHeader}><div className={s.cardTitle}>📊 По типам</div></div>
            {Object.entries(TYPE_LABELS).map(([type, label]) => {
              const items = route.filter(r => r.type === type)
              if (!items.length) return null
              const cost = items.reduce((s, r) => s + r.price, 0)
              return (
                <div key={type} className={s.typeRow}>
                  <span className={`${s.badge} ${TYPE_CLASS[type]}`}>{label}</span>
                  <span className={s.typeCount}>×{items.length}</span>
                  <span style={{ flex: 1 }} />
                  <span className={s.typeCost}>{cost.toLocaleString()} {CUR}</span>
                </div>
              )
            })}
          </div>
          <div className={s.card}>
            <div className={s.cardHeader}><div className={s.cardTitle}>💡 Советы</div></div>
            {['✈️ Оставляйте 2–3 часа на стыковки', '🏨 Бронируйте отели за 2–3 месяца — экономия 40%', '📱 Скачайте офлайн-карты перед вылетом', '💳 Уведомите банк об отъезде', '🧾 Сделайте копии документов'].map((tip, i) => (
              <p key={i} className={s.tip}>{tip}</p>
            ))}
          </div>
        </div>
      </div>

      {show && (
        <Modal title="Добавить остановку" onClose={() => setShow(false)} onConfirm={add}>
          <div className={s.fg}><label className={s.fl}>Тип</label>
            <select className={s.sel} value={f.type} onChange={e => setF({ ...f, type: e.target.value })}>
              {Object.entries(TYPE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div className={s.row}>
            <div><label className={s.fl}>Откуда</label><input className={s.inp} value={f.from} onChange={e => setF({ ...f, from: e.target.value })} placeholder="Город" /></div>
            <div><label className={s.fl}>Куда</label><input className={s.inp} value={f.to} onChange={e => setF({ ...f, to: e.target.value })} placeholder="Город" /></div>
          </div>
          <div className={s.row}>
            <div><label className={s.fl}>Дата</label><input type="date" className={s.inp} value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /></div>
            <div><label className={s.fl}>Время</label><input type="time" className={s.inp} value={f.time} onChange={e => setF({ ...f, time: e.target.value })} /></div>
          </div>
          <div className={s.fg}><label className={s.fl}>Стоимость</label><input type="number" className={s.inp} value={f.price} onChange={e => setF({ ...f, price: e.target.value })} placeholder="0" /></div>
          <div className={s.fg}><label className={s.fl}>Заметка</label><input className={s.inp} value={f.note} onChange={e => setF({ ...f, note: e.target.value })} placeholder="Рейс, отель..." /></div>
        </Modal>
      )}
    </div>
  )
}
