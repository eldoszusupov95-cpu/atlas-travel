import { useState, useEffect } from 'react'
import Header from './components/Header'
import HeroPanel from './components/HeroPanel'
import ToursTab from './components/ToursTab'
import RouteTab from './components/RouteTab'
import PackingTab from './components/PackingTab'
import BookingsTab from './components/BookingsTab'
import BudgetTab from './components/BudgetTab'
import Toast from './components/Toast'
import AuthScreen from './components/AuthScreen'
import ProfileModal from './components/ProfileModal'
import { DEFAULT_ROUTE } from './data/tours'
import s from './App.module.css'

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('atlas_current_user')) } catch { return null }
  })
  const [showProfile, setShowProfile] = useState(false)

  const [tab, setTab] = useState('tours')
  const [tripName, setTripName] = useState('Путешествие мечты')
  const [from, setFrom] = useState('Москва')
  const [to, setTo] = useState('Токио')
  const [start, setStart] = useState('2025-08-01')
  const [end, setEnd] = useState('2025-08-14')
  const [travelers, setTravelers] = useState(1)
  const [route, setRoute] = useState(DEFAULT_ROUTE)
  const [toasts, setToasts] = useState([])

  const addToast = (msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200)
  }

  const handleAuth = (u) => {
    setUser(u)
    addToast(`Добро пожаловать, ${u.name.split(' ')[0]}! 🎉`)
  }

  const handleLogout = () => {
    localStorage.removeItem('atlas_current_user')
    setUser(null)
    setShowProfile(false)
    addToast('Вы вышли из аккаунта', 'warn')
  }

  const handleUpdate = (u) => {
    setUser(u)
    addToast('Профиль обновлён ✓')
  }

  const days = start && end
    ? Math.max(1, Math.ceil((new Date(end) - new Date(start)) / 86400000))
    : 0

  if (!user) return <AuthScreen onAuth={handleAuth} />

  return (
    <>
      <Header
        activeTab={tab}
        setTab={setTab}
        user={user}
        onProfileClick={() => setShowProfile(true)}
      />
      <main className={s.main}>
        <HeroPanel
          tripName={tripName} setTripName={setTripName}
          from={from} setFrom={setFrom}
          to={to} setTo={setTo}
          start={start} setStart={setStart}
          end={end} setEnd={setEnd}
          travelers={travelers} setTravelers={setTravelers}
          routeCount={route.length}
        />
        {tab === 'tours' && <ToursTab addToast={addToast} />}
        {tab === 'route' && <RouteTab route={route} setRoute={setRoute} addToast={addToast} />}
        {tab === 'packing' && <PackingTab addToast={addToast} />}
        {tab === 'bookings' && <BookingsTab addToast={addToast} />}
        {tab === 'budget' && <BudgetTab addToast={addToast} tripDays={days} />}
      </main>

      {showProfile && (
        <ProfileModal
          user={user}
          onClose={() => setShowProfile(false)}
          onLogout={handleLogout}
          onUpdate={handleUpdate}
        />
      )}

      <Toast toasts={toasts} />
    </>
  )
}
