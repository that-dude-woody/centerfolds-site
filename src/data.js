export const NAV_LINKS = [
  { label: 'The house', href: '#house' },
  { label: 'The night', href: '#programme' },
  { label: 'The room', href: '#room' },
  { label: 'Tour', href: '#tour' },
  { label: 'VIP rooms', href: '#suites' },
  { label: 'Visit', href: '#reserve' },
]

export const TICKER = [
  'All nude entertainment',
  'Free entry 6–8',
  'VIP booths',
  'Open till 2',
  '391 Broadway',
]

export const PROGRAMME = [
  {
    time: 'six',
    meridiem: 'pm',
    title: 'Doors open',
    detail:
      'Free entry until eight. Find a seat, claim the rail, or ask the host about a VIP booth. The room fills slowly.',
    place: 'Main floor',
  },
  {
    time: 'nine',
    meridiem: 'pm',
    title: 'First set',
    detail:
      'The main stage comes up. Featured performers, full stage sets, and the shower stage between them.',
    place: 'Main stage',
  },
  {
    time: 'eleven',
    meridiem: 'pm',
    title: 'The floor',
    detail:
      'The lights stay low. Private dances, VIP booths, and a better view from the rail.',
    place: 'Main floor',
  },
  {
    time: 'one',
    meridiem: 'am',
    title: 'Last hour',
    detail:
      'The bar stays open until two. Last dances, last drink, last car home.',
    place: 'The bar',
  },
]

export const SPACES = [
  {
    name: 'The Main Stage',
    day: 'Nightly',
    sets: 'Main stage',
    blurb:
      'Featured performers and full stage sets under the lights. The best sightlines in the house.',
  },
  {
    name: 'The Shower Stage',
    day: 'Signature',
    sets: 'Shower stage',
    blurb:
      'Lit, mirrored, and impossible to ignore. The Centerfolds signature, running between main-stage sets.',
  },
  {
    name: 'The VIP Floor',
    day: 'By reservation',
    sets: 'VIP floor',
    blurb:
      'Booths and private rooms above the floor, with personal waitress service and a door that closes.',
  },
  {
    name: 'The Bar',
    day: 'Till 2 am',
    sets: 'The bar',
    blurb:
      'The long side of the room. Grab a seat, watch the floor, and stay for the last hour.',
  },
]

export const SUITES = [
  {
    name: 'VIP Booth',
    seats: 'Main floor',
    detail:
      'A reserved booth on the main floor with personal waitress service and a new dancer every two to three songs.',
  },
  {
    name: 'VIP Room',
    seats: 'Private',
    detail:
      'A private room off the floor for private dances, groups, and celebrations. Ask the host for current pricing.',
  },
  {
    name: 'Skybox',
    seats: 'Groups',
    detail:
      'A private skybox for birthdays, bachelor parties, and the kind of night that needs its own door.',
  },
]
