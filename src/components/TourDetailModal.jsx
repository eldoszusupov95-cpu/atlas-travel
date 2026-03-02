import { useEffect } from 'react'
import s from './TourDetailModal.module.css'

const CUR = '₽'

export default function TourDetailModal({ tour, onClose, addToast }) {
  const total = tour.expenses.reduce((sum, e) => sum + e.amount, 0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.modal}>
        {/* HERO */}
        <div className={s.hero}>
          <img className={s.heroImg} src={tour.bannerPhoto} alt={tour.country} />
          <div className={s.heroOverlay} />
          <button className={s.closeBtn} onClick={onClose}>✕</button>
          <div className={s.heroContent}>
            <div className={s.flag}>{tour.flag}</div>
            <h1 className={s.title}>{tour.country}</h1>
            <div className={s.subtitle}>
              <span>{tour.tagline}</span>
              <span className={s.badge}>⏱ {tour.duration}</span>
              <span className={s.badge}>⭐ {tour.rating}</span>
              <span className={s.badge}>👤 {(tour.reviews / 1000).toFixed(1)}k отзывов</span>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className={s.body}>
          {/* Description */}
          <div className={s.secTitle}>О направлении</div>
          <p className={s.desc}>{tour.desc}</p>

          {/* Info grid */}
          <div className={s.infoGrid}>
            {[
              ['Длительность', tour.duration],
              ['Рейтинг', `⭐ ${tour.rating} / 5.0`],
              ['Отзывов', tour.reviews.toLocaleString()],
              ['Полная стоимость', `${tour.total.toLocaleString()} ${CUR}`],
            ].map(([label, value]) => (
              <div key={label} className={s.infoItem}>
                <div className={s.infoLabel}>{label}</div>
                <div className={s.infoValue} style={label === 'Полная стоимость' ? { color: 'var(--blue-glow)' } : {}}>{value}</div>
              </div>
            ))}
          </div>

          {/* PLACES GALLERY */}
          <div className={s.secTitle}>Места, которые мы посетим</div>
          <div className={s.gallery}>
            {tour.places.map((place, i) => (
              <div key={i} className={s.placeCard}>
                <img
                  className={s.placeImg}
                  src={place.photo}
                  alt={place.name}
                  onError={e => { e.target.style.display = 'none' }}
                />
                <div className={s.placeBody}>
                  <div className={s.placeName}>{place.name}</div>
                  <div className={s.placeDesc}>{place.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* EXPENSES */}
          <div className={s.secTitle}>Подробные расходы</div>
          <div className={s.expenses}>
            {tour.expenses.map((exp, i) => (
              <div key={i} className={s.expBlock}>
                <span className={s.expIcon}>{exp.icon}</span>
                <div>
                  <div className={s.expName}>{exp.name}</div>
                  <div className={s.expAmt}>{exp.amount.toLocaleString()} {CUR}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={s.totalRow}>
            <span>Итого на 1 человека</span>
            <span className={s.totalAmt}>{total.toLocaleString()} {CUR}</span>
          </div>

          {/* ITINERARY */}
          <div className={s.secTitle}>Маршрут по дням</div>
          <ul className={s.itinerary}>
            {tour.itinerary.map((item, i) => (
              <li key={i} className={s.itItem}>
                <span className={s.itDay}>{item.day}</span>
                <span className={s.itText}>{item.text}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className={s.cta}>
            <button className={s.btnGhost} onClick={onClose}>Закрыть</button>
            <button className={s.btnPrimary} onClick={() => { addToast(`Тур в ${tour.country} добавлен в планы!`); onClose() }}>
              + Добавить в мои планы
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
