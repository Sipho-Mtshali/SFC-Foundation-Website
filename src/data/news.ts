export type NewsItem = {
  slug: string
  category: string
  date: string
  title: string
  excerpt: string
  body: string[]
}

export type EventItem = {
  slug: string
  title: string
  date: string
  time: string
  venue: string
  type: 'Workshop' | 'Open Day' | 'Community Session' | 'Partnership Event'
  description: string
  status: 'Upcoming' | 'Past'
}

export type GalleryItem = {
  id: string
  caption: string
  category: string
  programme: string
}

export const news: NewsItem[] = [
  {
    slug: 'foundation-registration',
    category: 'Announcement',
    date: 'March 2026',
    title: 'Skills for Change Foundation formally registered as an NPO',
    excerpt:
      'SFC Foundation has been registered with the Department of Social Development under NPO number 339-713-NPO, establishing its mandate to support education, skills development and community empowerment.',
    body: [
      'Skills for Change Foundation has been formally registered as a nonprofit organisation with the Department of Social Development under registration number 339-713-NPO.',
      'The foundation has been established to support education, skills development, youth empowerment and community development, with a particular focus on addressing barriers to educational opportunity, digital skills and access to technology.',
      'The foundation will work through community-driven initiatives and partnerships to create sustainable opportunities for young people and underserved communities.',
    ],
  },
  {
    slug: 'digital-literacy-partner-search',
    category: 'Programme Update',
    date: 'April 2026',
    title: 'First digital literacy workshop series: community partner confirmation in progress',
    excerpt:
      'Planning is underway for the foundation’s first introductory digital literacy workshop series, designed for absolute beginners in a community setting.',
    body: [
      'The foundation is currently confirming a community venue partner for its first digital literacy workshop series.',
      'The workshop will focus on foundational digital skills — computer operation, safe internet use, email and everyday productivity tools — delivered in a practical and supportive format for learners with limited prior exposure to technology.',
      'Dates, location and participant information will be published once confirmed.',
    ],
  },
  {
    slug: 'partnership-channel-open',
    category: 'Partnership',
    date: 'May 2026',
    title: 'Partnership enquiry channel now open for corporate and institutional partners',
    excerpt:
      'SFC Foundation is open to collaboration with corporates, schools, institutions and other organisations on education and skills development initiatives.',
    body: [
      'The foundation’s partnership enquiry channel is now open. We welcome enquiries relating to corporate social investment, programme sponsorship, equipment and technology donations, skills development partnerships and community outreach.',
      'Partnership enquiries can be submitted through the Partnerships page. We aim to respond within five working days with a proposal tailored to your CSI or CSR priorities.',
    ],
  },
  {
    slug: 'impact-framework-baseline',
    category: 'Reporting',
    date: 'June 2026',
    title: 'Impact reporting framework: baseline data collection begins',
    excerpt:
      'The foundation is establishing its monitoring and reporting framework so that impact can be communicated accurately and transparently.',
    body: [
      'Skills for Change Foundation is committed to reporting on its work honestly. No beneficiary numbers, statistics or outcomes will be published until they have been verified.',
      'Baseline data collection begins in Q2 2026. A mid-term review is planned for Q4 2026, with the first annual impact report expected in Q1 2027.',
    ],
  },
]

export const events: EventItem[] = [
  {
    slug: 'digital-skills-open-day',
    title: 'Digital Skills Open Day',
    date: 'Saturday, 18 July 2026',
    time: '09:00 – 13:00',
    venue: 'Community venue — to be confirmed',
    type: 'Open Day',
    description:
      'An open day introducing our digital literacy and coding programmes. Meet facilitators, tour the venue, and register for the next intake.',
    status: 'Upcoming',
  },
  {
    slug: 'partnership-info-session',
    title: 'Corporate Partnership Information Session',
    date: 'Thursday, 13 August 2026',
    time: '14:00 – 16:00',
    venue: 'Online (Microsoft Teams)',
    type: 'Partnership Event',
    description:
      'An information session for CSI/CSR managers and institutional partners interested in programme sponsorship, equipment donations and skills development partnerships.',
    status: 'Upcoming',
  },
  {
    slug: 'community-learner-workshop',
    title: 'Community Learner Workshop — Digital Literacy',
    date: 'Saturday, 20 June 2026',
    time: '09:00 – 12:00',
    venue: 'Community venue — to be confirmed',
    type: 'Workshop',
    description:
      'An introductory digital literacy workshop for community members. Basic computer skills, safe internet use and everyday digital tools.',
    status: 'Upcoming',
  },
  {
    slug: 'foundation-launch-session',
    title: 'Foundation Launch Session',
    date: 'Friday, 27 March 2026',
    time: '10:00 – 12:00',
    venue: 'South Africa — venue shared with attendees',
    type: 'Community Session',
    description:
      'The foundation’s launch session bringing together community partners, educators and potential funders to introduce Skills for Change Foundation’s mission and 2026 programme plan.',
    status: 'Past',
  },
]

export const gallery: GalleryItem[] = [
  {
    id: 'g-001',
    caption: 'Learners at a digital literacy workshop',
    category: 'Digital Literacy',
    programme: 'Digital Literacy',
  },
  {
    id: 'g-002',
    caption: 'Facilitator guiding a learner through basic computer skills',
    category: 'Digital Literacy',
    programme: 'Digital Literacy',
  },
  {
    id: 'g-003',
    caption: 'Learners exploring introductory coding concepts',
    category: 'Coding',
    programme: 'Coding & Programming',
  },
  {
    id: 'g-004',
    caption: 'Community members at a learning session',
    category: 'Community',
    programme: 'Community Education',
  },
  {
    id: 'g-005',
    caption: 'Youth participants during a career awareness session',
    category: 'Youth',
    programme: 'Youth Empowerment',
  },
  {
    id: 'g-006',
    caption: 'Partners and volunteers at a community initiative',
    category: 'Partnerships',
    programme: 'Partnerships',
  },
  {
    id: 'g-007',
    caption: 'Practical technology workshop in progress',
    category: 'ICT',
    programme: 'ICT & Technology Skills',
  },
  {
    id: 'g-008',
    caption: 'Community outreach activity',
    category: 'Community',
    programme: 'Community Education',
  },
  {
    id: 'g-009',
    caption: 'Learners celebrating completion of a workshop series',
    category: 'Digital Literacy',
    programme: 'Digital Literacy',
  },
]

export const testimonials = [
  {
    quote:
      'The workshop gave me the confidence to use a computer for the first time. I now apply for jobs online and help my younger brother with his schoolwork.',
    name: 'Learner',
    detail: 'Digital Literacy participant — placeholder',
  },
  {
    quote:
      'Being part of this programme showed me that technology is something I can build with, not just something I use. I want to study further in IT.',
    name: 'Learner',
    detail: 'Coding participant — placeholder',
  },
  {
    quote:
      'We were proud to partner with Skills for Change Foundation. Their community-driven approach makes a real, measurable difference.',
    name: 'Partner',
    detail: 'Corporate partner — placeholder',
  },
]