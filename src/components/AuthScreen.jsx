import axios from 'axios'
import { useState } from 'react'
import s from './AuthScreen.module.css'

const API_URL = 'https://69a0082c3188b0b1d5378674.mockapi.io/eldos/eeee'

export default function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // Register fields
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail]       = useState('')
  const [phone, setPhone]       = useState('')
  const [avatar, setAvatar]     = useState('')

  // Login fields
  const [loginEmail, setLoginEmail]       = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const AVATARS = ['🧳', '🌍', '✈️', '🏄', '🧗', '🚵', '🏕️', '🤿', '🎒', '🗺️', '⛵', '🦁']

  // ── REGISTER ────────────────────────────────────────────────────────────────
  const SignUp = async () => {
    const e = {}
    if (!username.trim()) e.username = 'Введите имя пользователя'
    if (!email.includes('@')) e.email = 'Неверный email'
    if (password.length < 6) e.password = 'Минимум 6 символов'
    setErrors(e)
    if (Object.keys(e).length) return

    setLoading(true)
    try {
      const response = await axios({
        method: 'post',
        url: API_URL,
        data: {
          name: username,
          password: password,
          email: email,
          phone: phone,
          avatar: avatar || '🌍',
        },
      })

      if (response.status === 201) {
        const user = {
          ...response.data,
          joinedAt: new Date().toLocaleDateString('ru-RU', { year: 'numeric', month: 'long' }),
        }
        localStorage.setItem('atlas_current_user', JSON.stringify(user))
        onAuth(user)
      }
    } catch (err) {
      setErrors({ api: 'Ошибка сервера. Попробуйте позже.' })
    } finally {
      setLoading(false)
    }
  }

  // ── LOGIN ────────────────────────────────────────────────────────────────────
  const SignIn = async () => {
    const e = {}
    if (!loginEmail.includes('@')) e.loginEmail = 'Неверный email'
    if (!loginPassword) e.loginPassword = 'Введите пароль'
    setErrors(e)
    if (Object.keys(e).length) return

    setLoading(true)
    try {
      // MockAPI не имеет настоящей авторизации — ищем пользователя по email
      const response = await axios.get(API_URL)
      const users = response.data
      const user = users.find(
        u => u.email === loginEmail && u.password === loginPassword
      )
      if (!user) {
        setErrors({ loginPassword: 'Неверный email или пароль' })
        return
      }
      localStorage.setItem('atlas_current_user', JSON.stringify(user))
      onAuth(user)
    } catch (err) {
      setErrors({ api: 'Ошибка сервера. Попробуйте позже.' })
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (m) => { setMode(m); setErrors({}) }

  return (
    <div className={s.screen}>
      <div className={s.blob1} />
      <div className={s.blob2} />

      <div className={s.card}>
        {/* Logo */}
        <div className={s.logo}>
          <div className={s.logoDot} />
          <span>Atl<em>a</em>s</span>
        </div>
        <p className={s.logoSub}>Планировщик путешествий</p>

        {/* Tabs */}
        <div className={s.tabs}>
          <button className={`${s.tab} ${mode === 'login' ? s.activeTab : ''}`} onClick={() => switchMode('login')}>
            Войти
          </button>
          <button className={`${s.tab} ${mode === 'register' ? s.activeTab : ''}`} onClick={() => switchMode('register')}>
            Регистрация
          </button>
        </div>

        {/* ── LOGIN FORM ── */}
        {mode === 'login' && (
          <div className={s.form}>
            <Field label="Email" error={errors.loginEmail}>
              <input
                className={`${s.inp} ${errors.loginEmail ? s.inpErr : ''}`}
                type="email"
                placeholder="you@example.com"
                value={loginEmail}
                onChange={e => { setLoginEmail(e.target.value); setErrors(p => ({ ...p, loginEmail: '' })) }}
                onKeyDown={e => e.key === 'Enter' && SignIn()}
              />
            </Field>

            <Field label="Пароль" error={errors.loginPassword}>
              <div className={s.passWrap}>
                <input
                  className={`${s.inp} ${errors.loginPassword ? s.inpErr : ''}`}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={e => { setLoginPassword(e.target.value); setErrors(p => ({ ...p, loginPassword: '' })) }}
                  onKeyDown={e => e.key === 'Enter' && SignIn()}
                />
                <button className={s.eyeBtn} type="button" onClick={() => setShowPass(p => !p)}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </Field>

            {errors.api && <p className={s.apiError}>{errors.api}</p>}

            <button className={`${s.submitBtn} ${loading ? s.loadingBtn : ''}`} onClick={SignIn} disabled={loading}>
              {loading ? <span className={s.spinner} /> : null}
              {loading ? 'Вход...' : 'Войти в аккаунт'}
            </button>

            <div className={s.hint}>
              <span className={s.hintText}>Нет аккаунта?</span>
              <button className={s.linkBtn} onClick={() => switchMode('register')}>Зарегистрируйтесь</button>
            </div>
          </div>
        )}

        {/* ── REGISTER FORM ── */}
        {mode === 'register' && (
          <div className={s.form}>
            <Field label="Имя пользователя" error={errors.username}>
              <input
                className={`${s.inp} ${errors.username ? s.inpErr : ''}`}
                type="text"
                placeholder="username"
                value={username}
                onChange={e => { setUsername(e.target.value); setErrors(p => ({ ...p, username: '' })) }}
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                className={`${s.inp} ${errors.email ? s.inpErr : ''}`}
                type="text"
                placeholder="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
              />
            </Field>

            <Field label="Пароль" error={errors.password}>
              <div className={s.passWrap}>
                <input
                  className={`${s.inp} ${errors.password ? s.inpErr : ''}`}
                  type={showPass ? 'text' : 'password'}
                  placeholder="password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })) }}
                />
                <button className={s.eyeBtn} type="button" onClick={() => setShowPass(p => !p)}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </Field>

            <Field label="Телефон">
              <input
                className={s.inp}
                type="text"
                placeholder="phone"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </Field>

            <div className={s.avatarSection}>
              <div className={s.avatarLabel}>Аватар — выберите или введите URL</div>
              <div className={s.avatarGrid}>
                {AVATARS.map(av => (
                  <button
                    key={av}
                    className={`${s.avatarBtn} ${avatar === av ? s.avatarActive : ''}`}
                    onClick={() => setAvatar(av)}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <input
                className={`${s.inp} ${s.avatarInp}`}
                type="text"
                placeholder="или вставьте URL изображения..."
                value={avatar}
                onChange={e => setAvatar(e.target.value)}
              />
            </div>

            {errors.api && <p className={s.apiError}>{errors.api}</p>}

            <button className={`${s.submitBtn} ${loading ? s.loadingBtn : ''}`} onClick={SignUp} disabled={loading}>
              {loading ? <span className={s.spinner} /> : null}
              {loading ? 'Регистрация...' : 'Создать аккаунт'}
            </button>

            <div className={s.hint}>
              <span className={s.hintText}>Уже есть аккаунт?</span>
              <button className={s.linkBtn} onClick={() => switchMode('login')}>Войти</button>
            </div>
          </div>
        )}

        <div className={s.demo}>
          <span className={s.demoBadge}>API</span>
          Данные сохраняются на mockapi.io
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', fontSize: '.68rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink3)', marginBottom: '.35rem' }}>
        {label}
      </label>
      {children}
      {error && <p style={{ fontSize: '.74rem', color: '#f87171', marginTop: '.3rem' }}>{error}</p>}
    </div>
  )
}
