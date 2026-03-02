import { useState } from 'react'
import { TYPE_LABELS, STATUS_LABELS } from '../data/tours'
import s from './BookingsTab.module.css'

const CUR = '₽'
const TYPE_CLASS = { flight: s.tf, hotel: s.th, train: s.tt, bus: s.tb, car: s.tc }
const STATUS_CLASS = { confirmed: s.sc, pending: s.sp, cancelled: s.sx }

const DEFAULT_BOOKINGS = [
  { id: 1, title: 'Japan Airlines JL402', type: 'flight', details: 'Москва → Токио, 01 авг', status: 'confirmed', price: 47000, ref: 'JL-10291' },
  { id: 2, title: 'APA Hotel Shinjuku', type: 'hotel', details: '02–07 авг, 5 ночей', status: 'confirmed', price: 28000, ref: 'APA-5512' },
  { id: 3, title: 'JR Pass 14 дней', type: 'train', details: 'Действителен 01–14 авг', status: 'pending', price: 38000, ref: 'Ожидание' },
  { id: 4, title: 'Granvia Kyoto Hotel', type: 'hotel', details: '07–11 авг, 4 ночи', status: 'pending', price: 22000, ref: 'Ожидание' },
]

function Modal({ title, onClose, onConfirm, children }) {
  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}><h3 className={s.modalTitle}>{title}</h3>{children}
        <div className={s.modalActions}><button className={s.btnGhost} onClick={onClose}>Отмена</button><button className={s.btnPrimary} onClick={onConfirm}>Сохранить</button></div>
      </div>
    </div>
  )
}

export default function BookingsTab({ addToast }) {
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS)
  const [show, setShow] = useState(false)
  const [f, setF] = useState({ title: '', type: 'flight', details: '', status: 'pending', price: '', ref: '' })

  const add = () => {
    if (!f.title) { addToast('Введите название', 'warn'); return }
    setBookings(b => [...b, { ...f, id: Date.now(), price: Number(f.price) || 0 }])
    setF({ title: '', type: 'flight', details: '', status: 'pending', price: '', ref: '' })
    setShow(false)
    addToast('Бронирование добавлено')
  }

  const total = bookings.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.price, 0)

  return (
    <div className={s.wrap}>
      <div className={s.statsRow}>
        {[['Всего', bookings.length, 'var(--ink)'], ['Подтверждено', bookings.filter(b => b.status === 'confirmed').length, '#34d399'], ['Ожидание', bookings.filter(b => b.status === 'pending').length, '#fbbf24'], ['Сумма', `${total.toLocaleString()}${CUR}`, 'var(--blue-glow)']].map(([l, v, c]) => (
          <div key={l} className={s.stat}>
            <div className={s.sl}>{l}</div>
            <div className={s.sv} style={{ color: c }}>{v}</div>
          </div>
        ))}
        <button className={s.btnPrimary} style={{ marginLeft: 'auto' }} onClick={() => setShow(true)}>+ Новое бронирование</button>
      </div>

      <div className={s.list}>
        {bookings.map(b => (
          <div key={b.id} className={s.card}>
            <div>
              <div className={s.cardTop}>
                <span className={`${s.spill} ${STATUS_CLASS[b.status]}`}>● {STATUS_LABELS[b.status]}</span>
                <span className={`${s.badge} ${TYPE_CLASS[b.type]}`}>{TYPE_LABELS[b.type]}</span>
              </div>
              <div className={s.cardTitle}>{b.title}</div>
              <div className={s.detail}>📅 {b.details}</div>
              <div className={s.detail}>🏷 Ref: <strong>{b.ref}</strong></div>
            </div>
            <div className={s.right}>
              <div className={s.price}>{Number(b.price).toLocaleString()} {CUR}</div>
              <div className={s.actions}>
                {b.status === 'pending' && <button className={s.btnConfirm} onClick={() => { setBookings(bk => bk.map(x => x.id === b.id ? { ...x, status: 'confirmed' } : x)); addToast('Подтверждено') }}>✓</button>}
                {b.status !== 'cancelled' && <button className={s.btnCancel} onClick={() => { setBookings(bk => bk.map(x => x.id === b.id ? { ...x, status: 'cancelled' } : x)); addToast('Отменено', 'warn') }}>Отменить</button>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {show && (
        <Modal title="Добавить бронирование" onClose={() => setShow(false)} onConfirm={add}>
          <div className={s.fg}><label className={s.fl}>Название</label><input className={s.inp} value={f.title} onChange={e => setF({ ...f, title: e.target.value })} placeholder="Отель, авиакомпания..." /></div>
          <div className={s.row}>
            <div><label className={s.fl}>Тип</label><select className={s.sel} value={f.type} onChange={e => setF({ ...f, type: e.target.value })}>{Object.entries(TYPE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
            <div><label className={s.fl}>Статус</label><select className={s.sel} value={f.status} onChange={e => setF({ ...f, status: e.target.value })}>{Object.entries(STATUS_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
          </div>
          <div className={s.fg}><label className={s.fl}>Детали</label><input className={s.inp} value={f.details} onChange={e => setF({ ...f, details: e.target.value })} placeholder="Даты, направление..." /></div>
          <div className={s.row}>
            <div><label className={s.fl}>Стоимость</label><input type="number" className={s.inp} value={f.price} onChange={e => setF({ ...f, price: e.target.value })} placeholder="0" /></div>
            <div><label className={s.fl}>Номер брони</label><input className={s.inp} value={f.ref} onChange={e => setF({ ...f, ref: e.target.value })} placeholder="REF-123" /></div>
          </div>
        </Modal>
      )}
    </div>
  )
}
