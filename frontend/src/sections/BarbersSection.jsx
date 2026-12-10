import { useState } from 'react'
import { shop } from '../data/shop.js'
import { useLanguage } from '../language.jsx'

export default function BarbersSection() {
  const { t } = useLanguage()
  const [photoFailed, setPhotoFailed] = useState(false)
  const number = shop.whatsapp.replace(/\D/g, '')
  const photo = (
    <div className="barber-card__photo" aria-hidden="true">
      {shop.barberPhoto && !photoFailed ? (
        <img src={shop.barberPhoto} alt="" loading="lazy" onError={() => setPhotoFailed(true)} />
      ) : (
        <span className="barber-card__initials">{t.barberName[0]}</span>
      )}
    </div>
  )

  return (
    <section className="section" id="barbers" data-ghost="THE BARBER">
      <div className="container">
        <p className="section__kicker">{t.team}</p>
        <h2 className="section__title">{t.meet}</h2>
        <p className="section__lead">{t.teamLead}</p>
        <p className="barbers-hint">{number ? t.teamHint : t.bookingSoon}</p>
        <div className="barbers-grid barbers-grid--solo">
          <article className="barber-card">
            {number ? (
              <a className="barber-card__link" href={'https://wa.me/' + number + '?text=' + encodeURIComponent(t.bookingText)}
                target="_blank" rel="noopener noreferrer" aria-label={t.bookingLabel}>
                {photo}
              </a>
            ) : photo}
            <div className="barber-card__body">
              <h3>{t.barberName}</h3>
              <p className="barber-card__title">{t.barber}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
