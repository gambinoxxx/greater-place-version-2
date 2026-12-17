// `vision` is the client's own wording from the Greater Place vision statement. The four stage names
// (Discover, Develop, Execute, Lead) are the client's. Local constant: the Pathway has no Prisma model (open decision). Copy is taken verbatim from
// docs/design-references/programs.html and training.html. Several details here are factual claims
// (rehearsal frequency, named shows, term lengths) that should be verified before launch.
export const PATHWAY = [
  {
    slug: 'discover',
    image: '/gallery/photo-09.webp',
    video: { src: '/gallery/flag-practice.mp4', poster: '/gallery/flag-practice-poster.webp', title: 'Flag practice' },
    number: 'Stage One',
    name: 'Discover',
    vision: 'Discover what’s within you.',
    track: 'Training',
    headline: 'Where every dancer begins.',
    description:
      'No experience needed. Dancers learn basic technique, rhythm and simple choreography in a relaxed group, and build the habits they will use in every later stage.',
    meta: [
      { label: 'Typical Length', value: '2 Terms' },
      { label: 'Class Size', value: 'Small Group' },
      { label: 'Age Range', value: '8–33' },
    ],
    bullets: [
      'Foundational technique and rhythm work',
      'Introduction to devotion and Pathway character values',
      'First group performance opportunity at a community event',
    ],
    photo: 'First class, learning the basics',
    cta: { label: 'Ask About Starting Here', href: '/contact' },
  },
  {
    slug: 'develop',
    image: '/gallery/photo-06.webp',
    video: { src: '/gallery/practice-to-performance.mp4', poster: '/gallery/practice-to-performance-poster.webp', title: 'From practice to performance' },
    number: 'Stage Two',
    name: 'Develop',
    vision: 'Develop your gifts and abilities.',
    track: 'JV',
    headline: 'Building real technique.',
    description:
      "Dancers who've built a foundation in Discover move into more demanding choreography and a faster rehearsal pace. Each newer dancer is also paired with an experienced one for mentoring.",
    meta: [
      { label: 'Typical Length', value: '2–3 Terms' },
      { label: 'Rehearsal', value: '2x / Week' },
      { label: 'Performs In', value: '2+ Shows' },
    ],
    bullets: [
      'Multi-style choreography: liturgical, praise, contemporary',
      'Paired mentorship with a Stage Three or Four dancer',
      'Eligible for smaller community performances',
    ],
    photo: 'Sharpening technique, JV rehearsal',
    cta: { label: 'Ask About This Stage', href: '/contact' },
  },
  {
    slug: 'execute',
    image: '/gallery/photo-03.webp',
    video: { src: '/gallery/flag-stage.mp4', poster: '/gallery/flag-stage-poster.webp', title: 'Flag worship at an event' },
    number: 'Stage Three',
    name: 'Execute',
    vision: 'Execute with confidence and purpose.',
    track: 'Varsity',
    headline: 'Ready for the main stage.',
    description:
      "Execute-stage dancers take lead and ensemble roles in the season's performances and keep refining their technique.",
    meta: [
      { label: 'Typical Length', value: 'Ongoing' },
      { label: 'Rehearsal', value: '3x / Week' },
      { label: 'Performs In', value: 'All Major Shows' },
    ],
    bullets: [
      'Lead and featured ensemble roles',
      'Advanced technique and choreography ownership',
      'First opportunities to co-lead warm-ups',
    ],
    photo: 'Full company rehearsal, ahead of a showcase',
    cta: { label: 'See Where They Perform', href: '/events' },
  },
  {
    slug: 'lead',
    image: '/gallery/photo-08.webp',
    number: 'Stage Four',
    name: 'Lead',
    vision: 'Grow into a leader who makes an impact.',
    track: 'Leadership',
    headline: 'Leading the next dancers.',
    description:
      'In the final stage, dancers lead warm-ups, mentor newer members, help plan rehearsals and set an example for the rest of the team. Some go on to teach.',
    meta: [
      { label: 'Typical Length', value: 'Ongoing' },
      { label: 'Role', value: 'Mentor / Co-Lead' },
      { label: 'Path Beyond', value: 'Instructor Track' },
    ],
    bullets: [
      'Leads warm-ups and mentors Stage One–Two dancers',
      'Shapes rehearsal structure alongside instructors',
      'Eligible for instructor and volunteer leadership roles',
    ],
    photo: 'A senior dancer mentoring a newer one',
    cta: { label: 'Meet Our Leaders', href: '/team' },
  },
]
