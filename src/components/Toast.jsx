import s from './Toast.module.css'

export default function Toast({ toasts }) {
  return (
    <div className={s.area}>
      {toasts.map(t => (
        <div key={t.id} className={`${s.toast} ${t.type === 'success' ? s.success : t.type === 'warn' ? s.warn : ''}`}>
          {t.msg}
        </div>
      ))}
    </div>
  )
}
