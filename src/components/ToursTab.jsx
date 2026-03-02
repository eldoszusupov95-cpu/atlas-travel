import { useState } from 'react'
import { TOURS } from '../data/tours'
import TourDetailModal from './TourDetailModal'
import s from './ToursTab.module.css'

const CUR = '₽'

export default function ToursTab({ addToast }) {
  const [detailTour, setDetailTour] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = TOURS.filter(t =>
    t.country.toLowerCase().includes(search.toLowerCase()) ||
    t.tagline.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={s.wrap}>
      {detailTour && (
        <TourDetailModal
          tour={detailTour}
          onClose={() => setDetailTour(null)}
          addToast={addToast}
        />
      )}

      <div className={s.toolbar}>
        <input
          className={s.search}
          placeholder="🔍  Поиск по стране или теме..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className={s.count}>{filtered.length} туров доступно</span>
      </div>

      <div className={s.grid}>
        {filtered.map(tour => (
          <div key={tour.id} className={s.card}>
            {/* Banner */}
            <div className={s.banner}>
              <img
                className={s.bannerImg}
                src={tour.bannerPhoto}
                alt={tour.country}
                onError={e => { e.target.parentElement.style.background = '#162035' }}
              />
              <div className={s.bannerOverlay} />
              <div className={s.bannerTop}>
                <span className={s.flagBig}>{tour.flag}</span>
                <span className={s.durBadge}>⏱ {tour.duration}</span>
              </div>
              <div className={s.bannerBottom}>
                <div className={s.country}>{tour.country}</div>
                <div className={s.tagline}>{tour.tagline}</div>
              </div>
            </div>

            {/* Body */}
            <div className={s.body}>
              <p className={s.desc}>{tour.desc}</p>

              {/* Thumbnail strip */}
              <div className={s.thumbsLabel}>Места посещения</div>
              <div className={s.thumbs}>
                {tour.places.slice(0, 5).map((place, i) => (
                  <div key={i} className={s.thumb} title={place.name}>
                    <img
                      src={place.photo}
                      alt={place.name}
                      onError={e => { e.target.style.display = 'none' }}
                    />
                    <div className={s.thumbName}>{place.name}</div>
                  </div>
                ))}
              </div>

              <div className={s.chips}>
                {tour.highlights.map(h => <span key={h} className={s.chip}>{h}</span>)}
              </div>

              <div className={s.footer}>
                <div>
                  <div className={s.priceLabel}>от</div>
                  <div className={s.price}>{tour.total.toLocaleString()} {CUR}</div>
                </div>
                <div className={s.rating}>
                  <span className={s.stars}>{'★'.repeat(Math.round(tour.rating))}</span>
                  <span>{tour.rating}</span>
                  <span className={s.ratingCount}>({(tour.reviews / 1000).toFixed(1)}k)</span>
                </div>
              </div>

              <button className={s.detailBtn} onClick={() => setDetailTour(tour)}>
                Подробнее о туре <span className={s.arrow}>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={s.empty}>
          <div className={s.emptyIcon}>🌍</div>
          <p>Туры не найдены</p>
        </div>
      )}
    </div>
  )
}
