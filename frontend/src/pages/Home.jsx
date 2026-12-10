import { useLanguage } from '../language.jsx'
import { BarberPole } from '../components/Icons.jsx'
import ServicesSection from '../sections/ServicesSection.jsx'
import BarbersSection from '../sections/BarbersSection.jsx'

export default function Home() {
  const { t } = useLanguage()
  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="hero" id="top">
        <div className="hero__overlay" />
        <div className="container hero__content">
          <p className="hero__est">{t.heroKicker}</p>
          <h1>
            {t.heroOne} <span>{t.heroOneAccent}</span>
            <br />
            {t.heroTwo} <span>{t.heroTwoAccent}</span>
          </h1>
          <div className="hero__actions hero__actions--spaced">
            <a href="#barbers" className="btn btn--gold btn--lg">{t.book}</a>
            <a href="#services" className="btn btn--outline btn--lg">{t.browse}</a>
          </div>
        </div>
        <div className="hero__pole" aria-hidden="true">
          <BarberPole />
        </div>
        <a href="#about" className="hero__scroll" aria-label={t.scroll}>
          <span />
        </a>
      </section>

      {/* ------------------------------------------------ heritage strip */}
      <section className="strip">
        <div className="container strip__inner">
          <div><strong aria-hidden="true">✂</strong><span>{t.stripOne}</span></div>
          <div><strong aria-hidden="true">✦</strong><span>{t.stripTwo}</span></div>
          <div><strong aria-hidden="true">◆</strong><span>{t.stripThree}</span></div>
        </div>
      </section>

      {/* ------------------------------------------------ about */}
      <section className="section" id="about" data-ghost="ABOOD">
        <div className="container about">
          <div className="about__text">
            <p className="section__kicker">{t.story}</p>
            <h2 className="section__title section__title--left">
              {t.storyTitle}
            </h2>
            <p>{t.storyOne}</p>
            <p>{t.storyTwo}</p>
          </div>

          <div className="about__media">
            <div className="about__photo">
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&h=1000&q=70"
                alt={t.storyAlt}
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none' }}
              />
            </div>
            <figure className="about__quote">
              <span className="about__quote-mark">“</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>— {t.barberName}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ServicesSection />
      <BarbersSection />

      {/* ------------------------------------------------ CTA banner */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <h2>{t.ready}</h2>
          <a href="#barbers" className="btn btn--dark btn--lg">{t.book}</a>
        </div>
      </section>
    </>
  )
}
