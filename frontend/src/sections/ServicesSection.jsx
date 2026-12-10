import { shop } from '../data/shop.js'
import { useLanguage } from '../language.jsx'
import { services } from '../data/services.js'
import { ServiceIcon } from '../components/Icons.jsx'

export default function ServicesSection() {
  const { language, t } = useLanguage()
  return (
    <section className="section section--dark" id="services" data-ghost="SERVICES">
      <div className="container">
        <p className="section__kicker">{t.offer}</p>
        <h2 className="section__title">{shop.currency ? t.servicesPrices : t.servicesTitle}</h2>

        <div className="services-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.id}>
              <span className="service-card__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="service-card__icon">
                <ServiceIcon name={s.icon} />
              </div>
              <div className="service-card__body">
                <div className="service-card__head">
                  <h3>{t[s.name]}</h3>
                  {shop.currency && s.price != null && (
                    <span className="service-card__price">
                      {new Intl.NumberFormat(language, { style: 'currency', currency: shop.currency }).format(s.price)}
                    </span>
                  )}
                </div>
                <p>{t[s.description]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
