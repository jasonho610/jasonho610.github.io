/* Every date on the calendar lives here. Add an entry, reload — nothing else to touch.
 *
 *   date     "YYYY-MM-DD", or "YYYY-MM" / "YYYY" when it is not pinned down yet
 *   kind     gig | conference | release        (sets the colour and the grouping)
 *   title    what it is
 *   venue    where it is
 *   venueUrl optional link for the venue name
 *   poster   optional image URL for the gig poster
 *   note     optional one line — guests, subs, programme
 *   video    optional YouTube id, for a set that was recorded
 *   playlist optional YouTube playlist id, when a whole night was filmed
 *   snow     true to let it snow over the card when this one is next up
 *   repeat   "first-saturday" for a residency — the next few dates are worked out for you
 *   links    optional [{ label, url }]
 *   tbc      true if the date is not confirmed
 */

var BLUE_NOTE = 'https://www.bluenotetaipei.com';

window.EVENTS = [
  {
    repeat: 'first-saturday', kind: 'gig',
    title: 'Sing Sang Sung with ETO',
    venue: 'Blue Note Taipei',
    venueUrl: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-shou-zhou-zhou-liu-te-yan-xiao-jiu-guan-li-de-da-le-tuan-8',
    poster: 'https://static.wixstatic.com/media/973c52_883a700c30f04574bbc80b8e008b3792~mv2.png/v1/fill/w_900,h_900,al_c/973c52_883a700c30f04574bbc80b8e008b3792~mv2.png',
    note: 'A big band in a small bar. Three hours with the ETO Jazz Big Band, swapping between full band and smaller combos. Doors at 8, music at 9.'
  },
  {
    date: '2027-01-13', kind: 'conference',
    title: 'ICASSP 2027 — notification',
    note: 'Whether MixJudge got in.',
    links: [{ label: 'arXiv:2610.30783', url: 'https://arxiv.org/abs/2610.30783' }]
  },
  {
    date: '2026-12-11', kind: 'gig',
    title: 'Jazz Meta Band',
    venue: 'Blue Note Taipei',
    venueUrl: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-wu-te-yan-bian-xing-chong-jue-shi-le-tuan-2026-12-11-21-30',
    poster: 'https://static.wixstatic.com/media/973c52_3459b97f8eab48bc957d0632f8612dc6~mv2.jpg/v1/fill/w_900,h_900,al_c/973c52_3459b97f8eab48bc957d0632f8612dc6~mv2.jpg',
    note: 'The Blue Note’s Friday night series. Two decades of playing together and a long run of festival work at home and abroad, across the standard repertoire. 21:30 to 23:30.',
    links: [{ label: 'Blue Note Taipei', url: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-wu-te-yan-bian-xing-chong-jue-shi-le-tuan-2026-12-11-21-30' }]
  },
  {
    date: '2026-12-12', kind: 'gig',
    title: 'Uno Kaoru Quartet — guest',
    venue: 'Blue Note Taipei',
    venueUrl: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-liu-te-yan-wu-ye-xun-si-zhong-zou-2026-12-12-21-30',
    poster: 'https://static.wixstatic.com/media/973c52_8ba0e9fa00e74e01912130c9b5955cb3~mv2.jpg/v1/fill/w_900,h_900,al_c/973c52_8ba0e9fa00e74e01912130c9b5955cb3~mv2.jpg',
    note: 'Feature guest. The Blue Note’s Saturday night series — cool jazz from the quartet Kaoru Uno has led since the Japanese pianist settled in Taipei decades ago. 21:30 to 23:30.',
    links: [{ label: 'Blue Note Taipei', url: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-liu-te-yan-wu-ye-xun-si-zhong-zou-2026-12-12-21-30' }]
  },
  {
    date: '2026-12-23', kind: 'gig',
    title: 'Christmas Swing with TJO', snow: true,
    venue: 'National Concert Hall, Taipei',
    venueUrl: 'https://www.opentix.life/event/2097504190905114625',
    poster: 'https://s3.resource.opentix.life/upload/program/1790087523521qiq9DV4Z2Q.jpeg',
    note: 'Saxophone in the Taipei Jazz Orchestra under Li Cheng-Yu, with the Taipei Jazz Vocals — The Nutcracker, carols, and Mandarin standards swung. Uno Kaoru on piano, Daniel Chen on guitar. 19:30 to 21:30; NT$500–2,000.',
    links: [{ label: 'The teaser', url: 'https://www.instagram.com/reel/DfZAK03k6XH/' }]
  },
  {
    date: '2026-11-20', kind: 'gig',
    title: 'Jones Project',
    venue: 'Riff Bar, Taipei',
    venueUrl: 'https://riffbarlivejazz.netlify.app/',
    poster: 'https://riffbarlivejazz.netlify.app/photos/riff/202602_Riff_0015.jpg',
    note: 'Modern jazz with drummer Jones Lin and friends — a different line-up every Friday at Riff Bar. With Lee Yi-An on guitar and Potter Huang on bass. 21:00 to 23:00, doors at 20:00. No cover; two-drink minimum, cash only.',
    links: [{ label: 'The announcement', url: 'https://www.instagram.com/p/Dfz7ISoD-tF/' }]
  },
  {
    date: '2026-11-28', kind: 'gig',
    title: 'Uno Kaoru Quartet — guest',
    venue: 'Blue Note Taipei',
    venueUrl: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-liu-te-yan-wu-ye-xun-si-zhong-zou-2026-11-28-21-30',
    poster: 'https://static.wixstatic.com/media/973c52_8ba0e9fa00e74e01912130c9b5955cb3~mv2.jpg/v1/fill/w_900,h_900,al_c/973c52_8ba0e9fa00e74e01912130c9b5955cb3~mv2.jpg',
    note: 'Feature guest, with Tom Huang on piano. The Blue Note’s Saturday night series — cool jazz from the quartet Kaoru Uno has led since the Japanese pianist settled in Taipei decades ago. 21:30 to 23:30.',
    links: [
      { label: 'Blue Note Taipei', url: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-liu-te-yan-wu-ye-xun-si-zhong-zou-2026-11-28-21-30' },
      { label: 'Tom Huang', url: 'https://jazznode.com/zh/artists/%E9%BB%83%E6%B5%A9%E7%91%84' }
    ]
  },
  {
    date: '2026-11-29', kind: 'gig',
    title: 'Tenor Showdown! — JHQ ft. Iming Lin',
    venue: 'Blue Note Taipei',
    venueUrl: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-ri-te-yan-h',
    poster: 'https://static.wixstatic.com/media/973c52_084a51377f1f4368855c8c8325b4f866~mv2.png/v1/fill/w_900,h_900,al_c/973c52_084a51377f1f4368855c8c8325b4f866~mv2.png',
    note: 'Two tenor saxophones on one stage — soul jazz, bebop and hard bop. With Iming Lin, Yu Chen Wu, Chiala Lee and Chi-lung Hsieh.',
    links: [
      { label: 'Blue Note Taipei', url: 'https://www.bluenotetaipei.com/events/tai-bei-lan-diao-zhou-ri-te-yan-h' },
      { label: 'The announcement', url: 'https://www.instagram.com/p/DfryUjmgV6E/' }
    ]
  },

  {
    date: '2026-10-03', kind: 'gig', title: 'Sing Sang Sung with ETO',
    venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, playlist: 'PLVws2-tNAatw',
    note: 'The October night — Donna Lee, El Gatote, Widow’s Walk, and an hour of combo.'
  },
  {
    date: '2026-05-29', kind: 'gig', title: 'ETO Combo — Blue Note special',
    venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, playlist: 'PLP_iwARvvcYTnZO8C8EyrD6c4dl4TNW9b',
    note: 'Two combos across the night, and Joy Spring twice.'
  },

  { date: '2026-10-16', kind: 'gig', title: 'Jazz Meta Band',     venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: '7jYHTUNpsXY' },
  { date: '2026-09-18', kind: 'gig', title: 'Jazz Meta Band',     venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'xUiDcbsulNI' },
  { date: '2026-08-29', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'UnoP6s00KWs' },
  { date: '2026-08-22', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'lC15ZTNRM3s' },
  { date: '2026-08-15', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'Swaf4S_65Fg', note: 'With Daniel.' },
  { date: '2026-08-08', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'oG3jlJ7vpT4', note: 'With Tom.' },
  { date: '2026-07-24', kind: 'gig', title: 'Jazz Meta Band',     venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'wh53Z2HcksU' },
  { date: '2026-07-18', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'tyORJn0aoZE' },
  { date: '2026-06-27', kind: 'gig', title: 'Uno Kaoru Quartet',  venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'qveZjnN5fxM' },
  { date: '2026-06-12', kind: 'gig', title: 'Jazz Meta Band',     venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'pVWl5lOuzFQ' },
  {
    date: '2026-06-10', kind: 'gig', title: 'Jason Ho Quintet',
    venue: 'Blue Note Taipei', venueUrl: BLUE_NOTE, video: 'WqYekGSZDcw',
    note: 'Guitar, piano, bass and drums. Joshua Redman, Herbie Hancock, and a few other corners of jazz, fusion and pop.',
    links: [{ label: 'The announcement', url: 'https://www.instagram.com/p/DY9JhUQASs3/' }]
  }
];
