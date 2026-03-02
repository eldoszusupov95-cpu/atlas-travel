import s from './Header.module.css'

const TABS = [
  ['tours', '🌍 Туры'],
  ['route', '🗺 Маршрут'],
  ['packing', '🎒 Багаж'],
  ['bookings', '📋 Брони'],
  ['budget', '💰 Бюджет'],
]

export default function Header({ activeTab, setTab, user, onProfileClick }) {
  return (
    <header className={s.hdr}>
      <div className={s.logo}>
        <div className={s.dot} />
        <span>Atl<em>a</em>s</span>
      </div>
      <nav className={s.nav}>
        {TABS.map(([key, label]) => (
          <button
            key={key}
            className={`${s.nb} ${activeTab === key ? s.active : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </nav>
      {user && (
        <button className={s.userBtn} onClick={onProfileClick}>
          <div className={s.userAvatar}>{user.avatar || '🌍'}</div>
          <div className={s.userInfo}>
            <div className={s.userName}>{user.name.split(' ')[0]}</div>
            <div className={s.userLabel}>Профиль</div>
          </div>
        </button>
      )}
    </header>
  )
}
