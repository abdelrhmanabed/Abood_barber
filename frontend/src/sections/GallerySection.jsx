import { useLanguage } from '../language.jsx'
const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
      <rect width="600" height="600" fill="#15151a"/>
      <text x="300" y="290" font-size="120" text-anchor="middle">💈</text>
      <text x="300" y="380" font-size="30" fill="#c9a227" text-anchor="middle" font-family="Tahoma">Abood Barber</text>
    </svg>`,
  )

const photos = [
  { id: 'photo-1503951914875-452162b0f3f1', alt: 'photo1' },
  { id: 'photo-1585747860715-2ba37e788b70', alt: 'photo2' },
  { id: 'photo-1599351431202-1e0f0137899a', alt: 'photo3' },
  { id: 'photo-1605497788044-5a32c7078486', alt: 'photo4' },
  { id: 'photo-1621605815971-fbc98d665033', alt: 'photo5' },
  { id: 'photo-1622286342621-4bd786c2447c', alt: 'photo6' },
]

export default function GallerySection() {
  const { t } = useLanguage()
  return (
    <section className="section section--dark" id="gallery" data-ghost="GALLERY">
      <div className="container">
        <p className="section__kicker">{t.galleryKicker}</p>
        <h2 className="section__title">{t.gallery}</h2>
        <p className="section__lead">{t.galleryLead}</p>

        <div className="gallery-grid">
          {photos.map((p) => (
            <figure className="gallery-item" key={p.id}>
              <img
                src={`https://images.unsplash.com/${p.id}?auto=format&fit=crop&w=700&q=70`}
                alt={t[p.alt]}
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src !== FALLBACK) e.currentTarget.src = FALLBACK
                }}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
