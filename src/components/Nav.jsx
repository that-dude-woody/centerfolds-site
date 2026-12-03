import { useEffect, useRef, useState } from 'react'

export default function Nav({ links }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1101px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={`nav${solid || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`}
      >
        <a
          className="nav__brand"
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Centerfolds, back to top"
        >
          <span className="nav__wordmark">Centerfolds</span>
          <span className="nav__descriptor">Gentlemen&rsquo;s Club</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((link) => (
            <a className="nav__link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <span className="nav__status">
            <i aria-hidden="true" />
            Open till 2
          </span>
          <a className="nav__cta" href="#reserve">
            Reservations
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <span className="nav__toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div className="menu" id="mobile-menu">
          <nav className="menu__nav" aria-label="Mobile">
            {links.map((link, index) => (
              <a
                className="menu__link"
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
                style={{ '--i': index }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="menu__foot">
            <div>
              <p className="menu__label">Reservations</p>
              <a className="menu__phone" href="tel:+14158340662">
                415-834-0662
              </a>
            </div>
            <div className="menu__address">
              <p className="menu__label">The house</p>
              <p>391 Broadway Street, San Francisco</p>
              <p>Open daily, 6 pm until 2 am</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
