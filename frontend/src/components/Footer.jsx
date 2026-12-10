import { shop } from '../data/shop.js'
import { useLanguage } from '../language.jsx'
export default function Footer() {
  const { language, t } = useLanguage()
  return (
    <footer className="footer" id="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">
            {t.brand} <em>{t.brandEnd}</em>
          </div>
          <p className="footer__tagline">{t.tagline}</p>
        </div>

        <div>
          <h4>{t.links}</h4>
          <ul>
            <li><a href="#services">{shop.currency ? t.servicesPrices : t.servicesTitle}</a></li>
            <li><a href="#barbers">{t.navTeam}</a></li>
          </ul>
        </div>

        {shop.hours[language] && (
          <div>
            <h4>{t.hours}</h4>
            <ul className="footer__hours">
              <li>{shop.hours[language]}</li>
            </ul>
          </div>
        )}
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} {t.brand} {t.brandEnd}. {t.rights}</span>
        </div>
      </div>
    </footer>
  )
}
