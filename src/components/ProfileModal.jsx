import axios from 'axios'
import { useState } from 'react'
import s from './ProfileModal.module.css'

const API_URL = 'https://69a007f73188b0b1d537859e.mockapi.io/myapp'

export default function ProfileModal({ user, onClose, onLogout, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [f, setF] = useState({ name: user.name, city: user.city || '', bio: user.bio || '', avatar: user.avatar || '🌍' })

  const AVATARS = ['🧳', '🌍', '✈️', '🏄', '🧗', '🚵', '🏕️', '🤿', '🎒', '🗺️', '⛵', '🦁']

  const save = async () => {
    setSaving(true)
    try {
      const response = await axios.put(`${API_URL}/${user.id}`, {
        name: f.name,
        avatar: f.avatar,
        city: f.city,
        bio: f.bio,
      })
      const updated = { ...user, ...response.data }
      localStorage.setItem('atlas_current_user', JSON.stringify(updated))
      onUpdate(updated)
      setEditing(false)
    } catch {
      // Fallback — обновляем только локально
      const updated = { ...user, ...f }
      localStorage.setItem('atlas_current_user', JSON.stringify(updated))
      onUpdate(updated)
      setEditing(false)
    } finally {
      setSaving(false)
    }
  }

  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}>
        <button className={s.closeBtn} onClick={onClose}>✕</button>

        {/* Header */}
        <div className={s.header}>
          <div className={s.bigAvatar}>{editing ? f.avatar : user.avatar || '🌍'}</div>
          <div>
            <div className={s.userName}>{user.name}</div>
            <div className={s.userEmail}>{user.email}</div>
            {user.phone && <div className={s.userPhone}>📞 {user.phone}</div>}
            <div className={s.joined}>С нами с {user.joinedAt || 'недавно'}</div>
          </div>
        </div>

        {!editing ? (
          <>
            <div className={s.statsGrid}>
              {[['✈️', user.trips || 0, 'Поездок'], ['🌍', user.countries || 0, 'Стран'], ['📋', user.bookings || 0, 'Броней'], ['💰', user.budget ? `${(user.budget / 1000).toFixed(0)}k` : '—', 'Бюджет']].map(([icon, val, label]) => (
                <div key={label} className={s.stat}>
                  <div className={s.statIcon}>{icon}</div>
                  <div className={s.statVal}>{val}</div>
                  <div className={s.statLabel}>{label}</div>
                </div>
              ))}
            </div>

            <div className={s.infoBlock}>
              {user.city && <div className={s.infoRow}><span className={s.infoIcon}>📍</span><span>{user.city}</span></div>}
              {user.bio && <div className={s.infoRow}><span className={s.infoIcon}>💬</span><span className={s.bioText}>{user.bio}</span></div>}
              {!user.city && !user.bio && <p className={s.empty}>Профиль пуст. Нажмите «Редактировать».</p>}
            </div>

            <div className={s.actions}>
              <button className={s.editBtn} onClick={() => setEditing(true)}>✏️ Редактировать профиль</button>
              <button className={s.logoutBtn} onClick={onLogout}>Выйти →</button>
            </div>
          </>
        ) : (
          <>
            <div className={s.editSection}>
              <div className={s.editLabel}>Аватар</div>
              <div className={s.avatarGrid}>
                {AVATARS.map(av => (
                  <button key={av} className={`${s.avatarBtn} ${f.avatar === av ? s.avatarActive : ''}`} onClick={() => set('avatar', av)}>{av}</button>
                ))}
              </div>
              <input className={s.inp} placeholder="или URL изображения..." value={AVATARS.includes(f.avatar) ? '' : f.avatar} onChange={e => set('avatar', e.target.value)} style={{ marginTop: '.5rem', fontSize: '.8rem' }} />
            </div>
            <div className={s.editSection}>
              <label className={s.editLabel}>Имя</label>
              <input className={s.inp} value={f.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div className={s.editSection}>
              <label className={s.editLabel}>Город</label>
              <input className={s.inp} placeholder="Откуда вы?" value={f.city} onChange={e => set('city', e.target.value)} />
            </div>
            <div className={s.editSection}>
              <label className={s.editLabel}>О себе</label>
              <textarea className={`${s.inp} ${s.textarea}`} rows={3} placeholder="Расскажите о себе..." value={f.bio} onChange={e => set('bio', e.target.value)} />
            </div>
            <div className={s.actions}>
              <button className={s.btnGhost} onClick={() => setEditing(false)} disabled={saving}>Отмена</button>
              <button className={s.editBtn} onClick={save} disabled={saving}>
                {saving ? '⏳ Сохранение...' : '💾 Сохранить'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
