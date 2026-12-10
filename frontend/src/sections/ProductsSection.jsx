import { useLanguage } from '../language.jsx'
import { products } from '../data/products.js'

export default function ProductsSection() {
  const { t } = useLanguage()
  return (
    <section className="section" id="products" data-ghost="SHOP">
      <div className="container">
        <p className="section__kicker">{t.ourShop}</p>
        <h2 className="section__title">{t.featured}</h2>
        <p className="section__lead">
          {t.shopLead}
        </p>

        <div className="products-grid">
          {products.map((p, i) => (
            <article
              className="product-card"
              key={p.id}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="product-card__visual" aria-hidden="true">
                {p.image
                  ? <img src={p.image} alt="" loading="lazy" />
                  : <span className="product-card__placeholder">{p.emoji}</span>}
              </div>
              <div className="product-card__body">
                <span className="product-card__cat">{t[p.category]}</span>
                <h3>{p.name}</h3>
                <p>{t[p.description]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
