import { useEffect, useRef, useState } from 'react'

export default function AgeGate({ onAccept }) {
  const [opening, setOpening] = useState(false)
  const [declined, setDeclined] = useState(false)
  const timer = useRef(null)
  const enterRef = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    enterRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape' && !opening) setDeclined(true)
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [opening])

  function handleEnter() {
    if (opening) return
    setOpening(true)
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    timer.current = window.setTimeout(
      () => {
        try {
          sessionStorage.setItem('centerfolds-age-verified', 'true')
        } catch {
          /* storage can be unavailable in private browsing */
        }
        onAccept()
      },
      reduceMotion ? 0 : 1050,
    )
  }

  return (
    <div
      className={`gate${opening ? ' is-opening' : ''}${declined ? ' is-declined' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
    >
      <div className="gate__panel gate__panel--left" aria-hidden="true" />
      <div className="gate__panel gate__panel--right" aria-hidden="true" />

      <div className="gate__content">
        <div className="gate__card">
          <span className="gate__seal" aria-hidden="true">
            <strong>18</strong>
            <small>and over</small>
          </span>
          <div className="gate__brand">
            <span className="gate__wordmark chrome-text">Centerfolds</span>
            <span className="gate__descriptor">Gentlemen&rsquo;s Club</span>
          </div>

          <span className="gate__ornament" aria-hidden="true">
            <i />
          </span>

          {declined ? (
            <>
              <h1 id="gate-title" className="gate__title">
                The curtain stays closed.
              </h1>
              <p className="gate__body">
                This house is for guests 18 and over. Come back when the night
                is yours to keep.
              </p>
              <div className="gate__actions">
                <button
                  type="button"
                  className="btn btn--primary gate__button"
                  onClick={() => setDeclined(false)}
                >
                  Return to the door
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 id="gate-title" className="gate__title">
                The night is for adults.
              </h1>
              <p className="gate__body">
                You must be 18 or older to step behind the velvet line.
              </p>
              <div className="gate__actions">
                <button
                  ref={enterRef}
                  type="button"
                  className="btn btn--primary gate__button"
                  onClick={handleEnter}
                >
                  Open the curtain
                </button>
                <button
                  type="button"
                  className="gate__leave"
                  onClick={() => setDeclined(true)}
                >
                  Not tonight
                </button>
              </div>
              <p className="gate__note">
                By entering, you confirm you are of legal age and agree to our
                house rules.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
