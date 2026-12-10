import { useLanguage } from '../language.jsx'
import { useEffect, useState } from 'react'

const links = [
  { to: '#services', label: 'navServices' },
  { to: '#barbers', label: 'navTeam' },
]

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a href="#top" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className="navbar__brand-mark">💈</span>
          <span className="navbar__brand-text">
            {t.brand} <em>{t.brandEnd}</em>
          </span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.to} href={l.to} onClick={() => setOpen(false)}>
              {t[l.label]}
            </a>
          ))}
        </nav>

        <label className="navbar__language-picker">
          <span>{t.language}</span>
          <select className="navbar__language" value={language}
            onChange={(event) => { setLanguage(event.target.value); setOpen(false) }}>
            <option value="ar" lang="ar">العربية</option>
            <option value="en" lang="en">English</option>
            <option value="de" lang="de">Deutsch</option>
          </select>
        </label>

        <button
          className={`navbar__burger ${open ? 'is-open' : ''}`}
          aria-label={t.menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
