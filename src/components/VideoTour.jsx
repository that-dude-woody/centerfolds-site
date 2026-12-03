import { useEffect, useState } from 'react'
import posterDesktop from '../assets/videos/drone-desktop.jpg'
import posterMobile from '../assets/videos/drone-mobile.jpg'

const VIMEO_IDS = {
  desktop: '1145989097',
  mobile: '1145988974',
}

function isNarrowViewport() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(max-width: 700px)').matches
}

export default function VideoTour() {
  const [mobile, setMobile] = useState(isNarrowViewport)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)')
    const onChange = (event) => {
      setMobile(event.matches)
      setPlaying(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const vimeoId = mobile ? VIMEO_IDS.mobile : VIMEO_IDS.desktop
  const poster = mobile ? posterMobile : posterDesktop
  const embedUrl = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&playsinline=1&title=0&byline=0&portrait=0&color=ff4fa3&app_id=58479`

  return (
    <div className={`tour__frame${mobile ? ' tour__frame--mobile' : ''}`}>
      {playing ? (
        <iframe
          src={embedUrl}
          title="Centerfolds SF drone tour"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          <img
            src={poster}
            alt="The Centerfolds SF neon sign on Broadway at night."
            loading="lazy"
            decoding="async"
          />
          <span className="tour__shade" aria-hidden="true" />
          <span className="tour__badge">Drone tour · 3:12</span>
          <button
            type="button"
            className="tour__play"
            onClick={() => setPlaying(true)}
            aria-label="Play the Centerfolds SF drone tour"
          >
            <span className="tour__play-icon" aria-hidden="true" />
            <span className="tour__play-label">
              Play the tour
              <small>Centerfolds SF after dark</small>
            </span>
          </button>
        </>
      )}
    </div>
  )
}
