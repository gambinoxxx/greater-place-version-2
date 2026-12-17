// Stand-in photos (real Greater Place photos in public/gallery) for cards that have no image yet:
// programs, classes, blog posts and team groups. The photo is chosen to fit the subject (flags,
// culture, worship, mentoring, rehearsal...) from the card's title and text, and the real image takes
// over as soon as one is uploaded in /admin.
const THEMES = [
  { words: /flag|banner|praise/i, photos: ['/gallery/photo-14.webp', '/gallery/photo-15.webp'] },
  { words: /cultur|ogene|igbo|egwu|african|tradition|heritage|wedding/i, photos: ['/gallery/photo-01.webp', '/gallery/photo-02.webp', '/gallery/photo-16.webp'] },
  { words: /worship|liturg|church|ministry|spirit|prayer/i, photos: ['/gallery/photo-03.webp', '/gallery/photo-12.webp', '/gallery/photo-13.webp'] },
  { words: /lead|mentor|sister|coach|leadership/i, photos: ['/gallery/photo-08.webp'] },
  { words: /faith|devotion|character|wellness|health|mind/i, photos: ['/gallery/photo-11.webp', '/gallery/photo-05.webp'] },
  { words: /train|class|rehears|practice|technique|learn|beginner|discover/i, photos: ['/gallery/photo-09.webp', '/gallery/photo-06.webp', '/gallery/photo-07.webp'] },
  { words: /perform|stage|show|concert|event/i, photos: ['/gallery/photo-03.webp', '/gallery/photo-10.webp'] },
  { words: /team|family|community|together|outreach/i, photos: ['/gallery/photo-04.webp', '/gallery/photo-08.webp'] },
]
const ANY = ['/gallery/photo-10.webp', '/gallery/photo-12.webp', '/gallery/photo-06.webp', '/gallery/photo-04.webp']

function hash(s) {
  let h = 0
  for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

// seed: a stable id (slug or name). text: title/description used to pick a fitting photo.
export function fallbackPhoto(seed = '', text = '') {
  const hay = `${seed} ${text}`
  const theme = THEMES.find((t) => t.words.test(hay))
  const list = theme ? theme.photos : ANY
  return list[hash(seed) % list.length]
}
