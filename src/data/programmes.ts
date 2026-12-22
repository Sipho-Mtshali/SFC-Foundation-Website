export type Programme = {
  slug: string
  title: string
  icon: 'monitor' | 'cpu' | 'code' | 'users' | 'home' | 'globe'
  tagline: string
  summary: string
  intro: string
  body: string[]
  covers: string[]
  outcome: string
  format: string
  disclaimer: string
  eligibility: string
  duration: string
  location: string
  howToApply: string
}

export const programmes: Programme[] = [
  {
    slug: 'digital-literacy',
    title: 'Digital Literacy',
    icon: 'monitor',
    tagline: 'Building confidence with everyday technology',
    summary:
      'Introductory digital skills that help learners use computers, the internet and essential software safely and confidently.',
    intro:
      'For many young people and community members, the barrier to the digital economy is not ability — it is access and confidence. Our digital literacy initiatives introduce foundational computer skills in supportive, community-based learning environments.',
    body: [
      'Sessions are designed for absolute beginners and are delivered in a practical, hands-on format. Participants learn how to operate a computer, manage files, navigate the internet responsibly and use everyday productivity tools.',
      'The emphasis is on building independence: learners leave able to continue practising on their own, to apply for opportunities online, and to support others in their households and communities.',
    ],
    covers: [
      'Basic computer operation and file management',
      'Safe and responsible internet use',
      'Email, online forms and digital communication',
      'Word processing, spreadsheets and presentations',
      'Understanding online services and opportunities',
    ],
    outcome:
      'After completion, participants can independently use a computer for online job applications, email and document processing.',
    format:
      'Delivered as short, non-accredited workshop series in community venues and partner spaces. Sessions are practical and participation-based.',
    disclaimer:
      'These are non-accredited skills workshops. They do not constitute a formal qualification. Any future accredited offering would be clearly identified as such.',
    eligibility:
      'Open to youth aged 15–25 and adult community members. No prior computer experience required.',
    duration: '6–8 weeks, 2 sessions per week, 2 hours per session.',
    location:
      'Community venues and partner spaces. Venue to be confirmed per intake.',
    howToApply:
      'Register your interest through the Contact page or the Get Involved form, and our team will confirm the next intake.',
  },
  {
    slug: 'ict-technology-skills',
    title: 'ICT & Technology Skills',
    icon: 'cpu',
    tagline: 'Practical technology capability for the modern workplace',
    summary:
      'Hands-on workshops introducing hardware, networks, troubleshooting and the technology that underpins modern organisations.',
    intro:
      'ICT skills are increasingly required across every sector. Our ICT and technology workshops introduce learners to the practical side of technology — how devices, networks and systems actually work.',
    body: [
      'Participants work directly with equipment and learn through doing. The focus is on practical understanding rather than theory alone, so that learners can apply what they learn in study, work and community settings.',
      'Workshops are designed to be accessible to learners with limited prior exposure to technology, while still providing a meaningful introduction to concepts that can be developed further.',
    ],
    covers: [
      'Computer hardware and basic assembly concepts',
      'Operating systems and software fundamentals',
      'Networking basics and connectivity',
      'Basic troubleshooting and maintenance',
      'Digital security and responsible device use',
    ],
    outcome:
      'After completion, participants understand basic hardware assembly, network configuration and troubleshooting.',
    format:
      'Practical, non-accredited workshop format delivered in small groups with supervised hands-on activities.',
    disclaimer: 'Non-accredited skills initiative. No formal qualification is awarded.',
    eligibility:
      'Open to youth aged 16–25. Basic computer familiarity recommended but not required.',
    duration: '8 weeks, 1–2 sessions per week, 2–3 hours per session.',
    location:
      'Partner computer labs or donated-equipment workspaces. Venue to be confirmed per intake.',
    howToApply:
      'Register your interest through the Contact page, selecting “ICT & Technology Skills” as your area of interest.',
  },
  {
    slug: 'coding-programming',
    title: 'Coding & Programming',
    icon: 'code',
    tagline: 'A first step into creating with technology',
    summary:
      'Introductory programming workshops that demystify code and show young people how to build simple, working projects.',
    intro:
      'Coding is a form of literacy for the digital age. Our introductory programming workshops give young people their first real experience of writing code and seeing it work.',
    body: [
      'Rather than starting with abstract theory, learners begin by building small, visible projects. This builds confidence quickly and shows that technology is something they can create with, not just consume.',
      'The programme emphasises problem-solving, logical thinking and persistence — capabilities that are valuable regardless of whether a learner continues into software development.',
    ],
    covers: [
      'Foundational programming concepts',
      'Block-based and beginner-friendly coding environments',
      'Building simple interactive projects',
      'Problem-solving and logical thinking',
      'Awareness of pathways into further study and work',
    ],
    outcome:
      'After completion, participants can build a simple interactive web page or mini-program.',
    format:
      'Introductory, non-accredited workshops. Learners are encouraged to continue practising independently and to explore further study pathways.',
    disclaimer:
      'Non-accredited introductory workshops. This is not a formal programming qualification.',
    eligibility:
      'Open to youth aged 14–25. No coding experience required — designed for absolute beginners.',
    duration: '6–10 weeks, 1 session per week, 2 hours per session.',
    location:
      'Partner venues and community computer labs. Venue to be confirmed per intake.',
    howToApply:
      'Register your interest through the Contact page, selecting “Coding & Programming” as your area of interest.',
  },
  {
    slug: 'youth-empowerment',
    title: 'Youth Empowerment',
    icon: 'users',
    tagline: 'Supporting young people into education and employment',
    summary:
      'Development initiatives that build skills, confidence and awareness of opportunities for young people.',
    intro:
      'Young people in South Africa face significant barriers when transitioning from school into further education and employment. Our youth empowerment initiatives focus on reducing those barriers.',
    body: [
      'Programmes combine practical skills development with career awareness, mentorship and exposure to real-world pathways. The aim is to help young people understand their options and take informed next steps.',
      'Initiatives are delivered in partnership with schools, community organisations and employers where appropriate, ensuring that support is relevant and grounded in local reality.',
    ],
    covers: [
      'Skills-building and personal development',
      'Career awareness and pathways',
      'Preparation for further education and training',
      'Work-readiness fundamentals',
      'Mentorship and guidance',
    ],
    outcome:
      'After completion, participants can write a CV, prepare for interviews and understand further study pathways.',
    format:
      'Community-based youth development initiatives, delivered as workshops, sessions and supported activities.',
    disclaimer: 'Youth development initiatives are not accredited qualifications.',
    eligibility:
      'Open to youth aged 15–28, with a focus on learners in Grades 10–12 and recent school leavers.',
    duration: 'Delivered as a series of workshops and supported sessions over a 6–12 week window.',
    location:
      'Schools, community centres and partner venues. Location confirmed per cohort.',
    howToApply:
      'Register your interest through the Contact page, selecting “Youth Empowerment” as your area of interest.',
  },
  {
    slug: 'community-education',
    title: 'Community Education',
    icon: 'home',
    tagline: 'Learning that happens close to home',
    summary:
      'Educational initiatives designed with and for communities, making learning accessible where people live.',
    intro:
      "Education is most effective when it is accessible and relevant to people's lives. Our community education initiatives take learning into community spaces and shape it around local needs.",
    body: [
      'We work with community members and local organisations to identify what learning would be most valuable and how it can be delivered in a way that fits people’s circumstances.',
      'This approach recognises that meaningful education is not only about content, but about access, trust and belonging.',
    ],
    covers: [
      'Community-based learning sessions',
      'Educational outreach activities',
      'Collaborative projects with local organisations',
      'Supporting underserved communities through learning',
      'Responding to locally identified needs',
    ],
    outcome:
      'After completion, community members can use acquired skills to support learning within their families.',
    format: 'Community-driven initiatives developed collaboratively with local partners.',
    disclaimer: 'Community education initiatives are non-accredited.',
    eligibility:
      'Open to community members of all ages, delivered in partnership with local organisations and community leaders.',
    duration: 'Varies per initiative — single sessions, workshop series or ongoing community programmes.',
    location:
      'Community halls, faith venues, schools and partner spaces, selected in consultation with the community.',
    howToApply:
      'Community organisations and members can propose a learning initiative through the Contact page.',
  },
  {
    slug: 'digital-inclusion',
    title: 'Digital Inclusion',
    icon: 'globe',
    tagline: 'Closing the gap in digital access and participation',
    summary:
      'Initiatives that promote access to digital knowledge and encourage participation in the digital economy.',
    intro:
      'Digital exclusion is a significant driver of inequality. Our digital inclusion initiatives work to ensure that more people have access to digital knowledge, tools and the confidence to participate.',
    body: [
      'Digital inclusion is about more than devices — it is about knowledge, confidence, connectivity and opportunity. We address these dimensions through a combination of awareness, learning and partnership.',
      'We also introduce young people to emerging technologies, so that they are not only consumers of technology but aware of its possibilities and implications.',
    ],
    covers: [
      'Promoting access to digital knowledge',
      'Introducing young people to technology',
      'Digital literacy initiatives',
      'Encouraging participation in the digital economy',
      'Exposure to emerging technologies',
    ],
    outcome:
      'After completion, participants can safely use the internet and understand the basic logic of the digital economy.',
    format: 'Initiatives delivered through partnerships, workshops and community engagement.',
    disclaimer: 'Digital inclusion initiatives are non-accredited.',
    eligibility:
      'Open to youth and community members, prioritising those with limited prior access to digital tools.',
    duration: 'Delivered as awareness sessions, workshops and community outreach activities.',
    location:
      'Community venues, partner organisations and outreach sites. Location confirmed per initiative.',
    howToApply:
      'Register your interest through the Contact page, or contact us to explore a partnership on a digital inclusion initiative.',
  },
]