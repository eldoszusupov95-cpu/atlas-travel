import s from './HeroPanel.module.css'

export default function HeroPanel({ tripName, setTripName, from, setFrom, to, setTo, start, setStart, end, setEnd, travelers, setTravelers, routeCount }) {
  const days = start && end ? Math.max(1, Math.ceil((new Date(end) - new Date(start)) / 86400000)) : 0
  return (
    <div className={s.hero}>
      <div className={s.grid}>
        <div>
          <div className={s.lbl}>Название поездки</div>
          <input className={s.title} value={tripName} onChange={e => setTripName(e.target.value)} placeholder="Моё путешествие..." />
          <div className={s.meta}>
            {[['Откуда', from, setFrom], ['Куда', to, setTo]].map(([label, val, set]) => (
              <div key={label} className={s.field}>
                <span className={s.fl}>{label}</span>
                <input className={s.fi} value={val} onChange={e => set(e.target.value)} />
              </div>
            ))}
            <div className={s.field}><span className={s.fl}>Начало</span><input type="date" className={s.fi} value={start} onChange={e => setStart(e.target.value)} /></div>
            <div className={s.field}><span className={s.fl}>Конец</span><input type="date" className={s.fi} value={end} onChange={e => setEnd(e.target.value)} /></div>
            <div className={s.field} style={{maxWidth:'90px'}}><span className={s.fl}>Чел.</span><input type="number" min="1" max="20" className={s.fi} value={travelers} onChange={e => setTravelers(Number(e.target.value))} /></div>
          </div>
        </div>
        <div className={s.stats}>
          {[['дней', days], ['чел.', travelers], ['точек', routeCount]].map(([label, val]) => (
            <div key={label} className={s.stat}>
              <div className={s.sv}>{val}</div>
              <div className={s.sl}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
