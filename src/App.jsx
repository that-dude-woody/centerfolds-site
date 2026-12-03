import { useRef, useState } from 'react'
import './App.css'
import AgeGate from './components/AgeGate'
import Nav from './components/Nav'
import ReserveForm from './components/ReserveForm'
import Tilt from './components/Tilt'
import VideoTour from './components/VideoTour'
import { NAV_LINKS, PROGRAMME, SPACES, SUITES, TICKER } from './data'
import barPhoto from './assets/photos/bar.jpg'
import corridorPhoto from './assets/photos/corridor.jpg'
import entrancePhoto from './assets/photos/entrance.jpg'
import floorAltPhoto from './assets/photos/floor-alt.jpg'
import floorPhoto from './assets/photos/floor.jpg'
import showerAltPhoto from './assets/photos/shower-alt.jpg'
import showerPhoto from './assets/photos/shower.jpg'
import stageAltPhoto from './assets/photos/stage-alt.jpg'
import stagePhoto from './assets/photos/stage.jpg'

const SPACE_PHOTOS = [
  {
    src: stageAltPhoto,
    alt: 'The main stage at Centerfolds SF under violet light.',
  },
  {
    src: showerAltPhoto,
    alt: 'The mirrored shower stage at Centerfolds SF.',
  },
  {
    src: floorAltPhoto,
    alt: 'The main floor and VIP seating at Centerfolds SF.',
  },
  {
    src: barPhoto,
    alt: 'The bar at Centerfolds SF with its illuminated sign.',
  },
]

function readVerification() {
  try {
    return sessionStorage.getItem('centerfolds-age-verified') === 'true'
  } catch {
    return false
  }
}

function Hero() {
  const heroRef = useRef(null)

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return
    const node = heroRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <header
      className="hero"
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
    >
      <div className="hero__media" aria-hidden="true">
        <img
          src={floorPhoto}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="hero__beams" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="hero__spotlight" aria-hidden="true" />

      <div
        className="hero__curtain hero__curtain--left"
        aria-hidden="true"
      />
      <div
        className="hero__curtain hero__curtain--right"
        aria-hidden="true"
      />

      <div className="hero__disco" aria-hidden="true">
        <span className="hero__disco-chain" />
        <span className="hero__disco-ball" />
      </div>

      <span className="hero__sparkle hero__sparkle--one" aria-hidden="true">
        ✦
      </span>
      <span className="hero__sparkle hero__sparkle--two" aria-hidden="true">
        ✦
      </span>
      <span className="hero__sparkle hero__sparkle--three" aria-hidden="true">
        ✦
      </span>

      <div className="hero__arch" aria-hidden="true" />
      <div className="hero__haze" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__kicker">
          <span>North Beach, San Francisco</span>
          <span className="hero__kicker-line" aria-hidden="true" />
          <span>Open nightly</span>
        </p>

        <h1 className="hero__title chrome-text" data-text="Centerfolds">
          Centerfolds
        </h1>

        <p className="hero__descriptor">
          <span className="hero__descriptor-line" aria-hidden="true" />
          Gentlemen&rsquo;s Club
          <span className="hero__descriptor-line" aria-hidden="true" />
        </p>

        <p className="hero__lede">
          Fully nude entertainment, two stages, VIP rooms and a bar that stays
          open until two. North Beach, after dark.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#reserve">
            Reserve a booth
          </a>
          <a className="btn btn--glass" href="#room">
            See the room
          </a>
        </div>
      </div>

      <div className="hero__float hero__float--age" aria-hidden="true">
        <strong>18</strong>
        <span>and over</span>
      </div>

      <div className="hero__float hero__float--vip" aria-hidden="true">
        <span>VIP booths</span>
        <small>By reservation</small>
      </div>

      <div className="hero__foot">
        <span>Open daily, 6 pm to 2 am</span>
        <span>391 Broadway Street, San Francisco</span>
        <span>18 and over, photo ID required</span>
      </div>
    </header>
  )
}

function App() {
  const [entered, setEntered] = useState(readVerification)

  return (
    <>
      <div className="site" inert={!entered}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Nav links={NAV_LINKS} />

        <main id="main">
          <Hero />

          <div className="ticker" aria-label="Centerfolds SF at a glance">
            <div className="ticker__track">
              {[0, 1].map((group) => (
                <div
                  className="ticker__group"
                  key={group}
                  aria-hidden={group === 1 ? 'true' : undefined}
                >
                  {TICKER.map((item) => (
                    <span className="ticker__item" key={`${group}-${item}`}>
                      <span className="ticker__star" aria-hidden="true">
                        ✦
                      </span>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <section className="section house" id="house">
            <div className="wrap">
              <div className="section-intro">
                <h2 className="display">A room that keeps its own time.</h2>
                <p className="lede">
                  Centerfolds holds its own corner of North Beach: a fully nude
                  club built for long nights, private dances, and a room that
                  never feels rushed.
                </p>
              </div>

              <div className="house__body">
                <div className="house__copy">
                  <p className="has-dropcap">
                    The main floor is built around a stage, with a shower stage
                    behind it, mirrored walls, low light, and more than one dark
                    corner to watch from. There is no clock in the room. The bar
                    stays open until two.
                  </p>
                  <p>
                    Booths can be reserved. Private rooms can be closed. Our
                    hosts will remember your table, your drink and your name —
                    and forget everything else.
                  </p>

                  <blockquote>
                    Discretion isn&rsquo;t a policy here. It&rsquo;s the
                    architecture.
                  </blockquote>

                  <p>
                    Whether you come for the first set or the last hour, the
                    night is yours to keep.
                  </p>

                  <a className="text-link" href="#programme">
                    See how the evening unfolds
                  </a>
                </div>

                <figure className="house__figure">
                  <div className="mirror">
                    <div className="mirror__glass">
                      <img
                        className="mirror__photo"
                        src={corridorPhoto}
                        alt="The red-carpeted corridor leading to the private rooms at Centerfolds SF."
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="mirror__sticker" aria-hidden="true">
                      18<span>+</span>
                    </span>
                    <div className="mirror__plaque">
                      <span>Private rooms</span>
                      <strong>By reservation</strong>
                    </div>
                  </div>
                  <figcaption>
                    Low light, a closed door, and no reason to hurry.
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section className="section programme" id="programme">
            <div className="wrap">
              <div className="section-intro">
                <h2 className="display">The night, in four movements.</h2>
                <p className="lede">
                  Doors open at six, every night. The house sets its own pace
                  from there; set times vary.
                </p>
              </div>

              <div className="programme__layout">
                <figure className="programme__figure">
                  <div className="programme__photo-wrap">
                    <img
                      src={stagePhoto}
                      alt="A stage with a brass pole under violet light at Centerfolds SF."
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="programme__tag">Live · Main stage</span>
                  </div>
                  <figcaption>The main stage, before the first set.</figcaption>
                </figure>

                <div className="programme__body">
                  <ol className="programme__list">
                    {PROGRAMME.map((moment) => (
                      <li className="programme__item" key={moment.title}>
                        <p className="programme__time">
                          <span className="programme__time-value">
                            {moment.time}
                          </span>
                          <sup>{moment.meridiem}</sup>
                        </p>
                        <div className="programme__copy">
                          <h3>{moment.title}</h3>
                          <p>{moment.detail}</p>
                        </div>
                        <p className="programme__place">{moment.place}</p>
                      </li>
                    ))}
                  </ol>

                  <div className="programme__foot">
                    <p>
                      Set times vary. Booths are best booked ahead; the current
                      lineup is confirmed when you reserve.
                    </p>
                    <a className="text-link" href="#reserve">
                      Choose your hour
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section room" id="room">
            <div className="wrap">
              <div className="section-intro">
                <h2 className="display">The room, after dark.</h2>
                <p className="lede">
                  Four places to lose the night: the main stage, the shower
                  stage, the VIP floor, and the bar. The bill changes nightly;
                  our host will tell you who is on when you arrive.
                </p>
              </div>

              <div className="room__grid">
                {SPACES.map((space, index) => (
                  <Tilt className="room-card-wrap" key={space.name} strength={7}>
                    <article className="room-card">
                      <div className="room-card__media">
                        <img
                          src={SPACE_PHOTOS[index].src}
                          alt={SPACE_PHOTOS[index].alt}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="room-card__tag">{space.day}</span>
                      </div>
                      <div className="room-card__body">
                        <p className="room-card__meta">{space.sets}</p>
                        <h3>{space.name}</h3>
                        <p className="room-card__blurb">{space.blurb}</p>
                      </div>
                    </article>
                  </Tilt>
                ))}
              </div>

              <div className="room__foot">
                <p>Adults only. The bill changes nightly.</p>
                <a className="text-link" href="#reserve">
                  Reserve to see tonight&rsquo;s bill
                </a>
              </div>
            </div>
          </section>

          <section className="section tour" id="tour">
            <div className="wrap">
              <div className="tour__head">
                <div>
                  <p className="tour__kicker">
                    <span className="tour__dot" aria-hidden="true" />
                    Night flight
                  </p>
                  <h2 className="display">Take the tour.</h2>
                </div>
                <p className="lede">
                  A three-minute drone pass over Broadway: the neon sign, the
                  street, and the door you&rsquo;ll be looking for.
                </p>
              </div>

              <VideoTour />

              <div className="tour__foot">
                <p>Centerfolds SF · 391 Broadway</p>
                <a
                  className="text-link"
                  href="https://vimeo.com/1145989097"
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on Vimeo
                </a>
              </div>
            </div>
          </section>

          <section className="section suites" id="suites">
            <div className="wrap suites__layout">
              <div className="suites__intro">
                <h2 className="display">Behind the velvet line.</h2>
                <p className="lede">
                  A booth on the floor. A private room off it. A skybox above
                  it. Each comes with service, privacy, and a door that closes.
                </p>
                <a className="btn btn--ghost" href="#reserve">
                  Reserve a VIP room
                </a>

                <figure className="suites__figure">
                  <div className="suites__photo-wrap">
                    <img
                      src={entrancePhoto}
                      alt="The marble reception desk and illuminated Centerfolds sign at the club entrance."
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="suites__stamp" aria-hidden="true">
                      VIP
                      <br />
                      Access
                    </span>
                  </div>
                  <figcaption>The entrance, 391 Broadway.</figcaption>
                </figure>
              </div>

              <div className="suites__content">
                <ul className="suites__list">
                  {SUITES.map((suite) => (
                    <li className="suite" key={suite.name}>
                      <div className="suite__top">
                        <h3>{suite.name}</h3>
                        <p>{suite.seats}</p>
                      </div>
                      <p className="suite__detail">{suite.detail}</p>
                    </li>
                  ))}
                </ul>
                <p className="suites__note">
                  VIP pricing and availability are confirmed by the host.
                  Booths and rooms are best booked ahead.
                </p>
              </div>
            </div>
          </section>

          <section className="interlude" aria-label="A note on discretion">
            <img
              className="interlude__photo"
              src={showerPhoto}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="interlude__inner">
              <p className="interlude__quote">The city ends at the door.</p>
              <p className="interlude__note">
                All genders welcome. Valid ID required. Nothing leaves the room.
              </p>
            </div>
          </section>

          <section className="section reserve" id="reserve">
            <div className="wrap reserve__layout">
              <div className="reserve__aside">
                <h2 className="display">Your night is waiting.</h2>
                <p className="lede">
                  Tell us when you would like to come in. Our host will confirm
                  the time, the room, and anything you would like waiting.
                </p>

                <dl className="reserve__details">
                  <div className="reserve__detail">
                    <dt>Address</dt>
                    <dd>
                      391 Broadway Street
                      <br />
                      San Francisco, CA 94133
                    </dd>
                  </div>
                  <div className="reserve__detail">
                    <dt>Hours</dt>
                    <dd>Open daily, 6 pm to 2 am</dd>
                  </div>
                  <div className="reserve__detail">
                    <dt>Entry</dt>
                    <dd>Free until 8 pm. $30 after; locals $10 with ID.</dd>
                  </div>
                  <div className="reserve__detail">
                    <dt>Telephone</dt>
                    <dd>
                      <a href="tel:+14158340662">415-834-0662</a>
                    </dd>
                  </div>
                  <div className="reserve__detail">
                    <dt>Email</dt>
                    <dd>
                      <a href="mailto:manager@centerfoldssf.com">
                        manager@centerfoldssf.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <ReserveForm />
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="wrap">
            <div className="footer__top">
              <div>
                <a
                  className="footer__brand"
                  href="#top"
                  aria-label="Centerfolds, back to top"
                >
                  Centerfolds
                </a>
                <p className="footer__tag">After dark, beautifully.</p>
              </div>

              <nav className="footer__nav" aria-label="Footer">
                {NAV_LINKS.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
                <a href="tel:+14158340662">415-834-0662</a>
              </nav>
            </div>

            <div className="footer__bottom">
              <div className="footer__legal-block">
                <p className="footer__legal">
                  18 and over. Valid photo ID required. All genders welcome.
                  Management reserves the right of admission.
                </p>
                <p className="footer__credits">
                  Photography of Centerfolds SF. All imagery used with
                  permission.
                </p>
              </div>
              <p className="footer__concept">
                &copy; 2026 Centerfolds SF. 391 Broadway Street, San Francisco.
              </p>
            </div>
          </div>
          <div className="footer__mega chrome-text" aria-hidden="true">
            Centerfolds
          </div>
        </footer>
      </div>

      {!entered && <AgeGate onAccept={() => setEntered(true)} />}

      <div className="grain" aria-hidden="true" />
    </>
  )
}

export default App
