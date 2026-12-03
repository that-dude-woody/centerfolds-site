# Centerfolds SF — Gentlemen's Club

A single-page site for Centerfolds SF at 391 Broadway in North Beach, San Francisco. Built with React
and Vite.

The art direction is "neon boudoir": deep noir, chrome and iridescent type, magenta light, a floating
glass navigation, a mirror-ball hero, neon ticker, 3D tilt photography cards, glass VIP panels, wax-seal
accents, and official photography of the club.

## Run it

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # oxlint
```

## What's included

- 18+ age gate with a curtain-lift entrance and session memory
- Floating glass nav with live "open till 2" status and a full-screen mobile menu
- Chrome hero title, cursor spotlight, moving light beams, mirror ball and floating 18+/VIP badges
- Scrolling neon venue ticker
- Official venue photography in layered, hover-tilting room cards
- Click-to-play official Vimeo drone tour, with separate desktop and mobile versions
- Nightly programme as glass timeline cards with chrome times
- VIP booth/room/skybox panels with a 3D entrance photo and seal
- Paper invitation-style reservation form with wax seal, gradient edge and success state
- Oversized chrome footer wordmark, reduced-motion support, keyboard focus styles and responsive layout

## Video

The “Take the tour” section uses the venue’s official Vimeo drone tour, not a downloaded copy:

- Desktop: [Vimeo 1145989097](https://vimeo.com/1145989097)
- Mobile: [Vimeo 1145988974](https://vimeo.com/1145988974)

Vimeo may block playback on `localhost`; verify the player on the production domain. The “Watch on
Vimeo” link is the fallback. Full source inventory, including the separate Booty Wars MP4 kept outside
the public page, is in [VIDEO-SOURCES.md](VIDEO-SOURCES.md). The 8 MB event clip is archived locally in
`media/` and excluded from Git.

## Photography

All interior photographs are from [Centerfolds SF](https://centerfoldssf.com/media-gallery/) and are
used with permission from the venue. Images are stored locally in `src/assets/photos/`:

- `floor.jpg` — main floor and stages (hero)
- `corridor.jpg` — corridor to the private rooms
- `stage.jpg` — main stage (programme)
- `entrance.jpg` — reception at 391 Broadway
- `shower.jpg` — shower stage (interlude)
- `stage-alt.jpg`, `shower-alt.jpg`, `floor-alt.jpg`, `bar.jpg` — room cards

## Venue facts used

- 391 Broadway Street, San Francisco, CA 94133
- Open daily, 6 pm–2 am
- 18+ with valid photo ID
- Free entry 6–8 pm
- Fully nude entertainment, stage and shower shows, private dances, VIP booths/rooms, skyboxes
- Non-alcoholic bar per the venue FAQ
- 415-834-0662 · manager@centerfoldssf.com

## Notes

- The reservation form is front-end only. It validates and shows a confirmation, but does not send
  anything to a server. The success state says so.
- centerfoldssf.com currently contains conflicting information about age (18+ in the venue FAQ vs
  21+ in one meta description) and alcohol (the venue FAQ says none, while the bar menu lists wine,
  beer and champagne). This build follows the venue FAQ's 18+ policy and avoids alcohol claims.
  Confirm both before launch.
- The room section presents the stages, VIP floor and bar rather than a nightly performer lineup.
  Replace it with real performer names and approved portraits when available.
- Fonts are loaded from Google Fonts (Bodoni Moda + Archivo) with local serif and sans fallbacks.
- Age confirmation is stored in `sessionStorage`; it is a UX gate, not server-side access control.
- The ticker pauses on hover; all looping/decorative motion is disabled under
  `prefers-reduced-motion`.
