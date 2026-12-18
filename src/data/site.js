// Site-wide copy and configuration carried over from the original site.

export const SITE = {
  name: 'Nexzen Digital',
  tagline: 'Strategy, design, development & growth for ambitious brands.',
  titleSuffix: 'Nexzen Digital',
  defaultTitle: 'Nexzen Digital — Strategy, Design, Development & Growth',
}

export const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
]

export const FOOTER_LINKS = [{ to: '/', label: 'Home' }, ...NAV_LINKS]

export const HOME_STATS = [
  { label: 'Conversion Lift', value: '+84% Avg.', text: 'Focused UX & checkout clarity across launches.', color: 'text-aqua' },
  { label: 'Brand Systems', value: '40+ Shipped', text: 'Cohesive visual identities & design kits.', color: 'text-coral' },
  { label: 'Performance', value: '99/100 Speed', text: 'Clean front-end engineering on every device.', color: 'text-lime' },
  { label: 'Client Retention', value: '96% Return', text: 'Long-term partnerships built on execution.', color: 'text-tangerine' },
]

export const WORK_STATS = [
  { value: '40+', label: 'Case Studies & Launches' },
  { value: '+84%', label: 'Avg. Conversion Lift', color: 'text-aqua' },
  { value: '99/100', label: 'Performance Benchmark', color: 'text-lime' },
  { value: '07', label: 'Core Disciplines', color: 'text-coral' },
]

export const WORK_PROCESS = [
  { n: '01', color: 'text-brand', title: 'Audit & Positioning', text: 'Clarify audience friction, value hierarchy, and conversion targets.' },
  { n: '02', color: 'text-aqua', title: 'Identity & System Design', text: 'Establish typography, components, and editorial storytelling.' },
  { n: '03', color: 'text-coral', title: 'Engineering & Polish', text: 'Build fast, responsive experiences tested across real screens.' },
  { n: '04', color: 'text-lime', title: 'Launch & Growth Loop', text: 'Track outcomes, refine messaging, and scale acquisition.' },
]

export const ABOUT_STATS = [
  { value: '40+', label: 'Brands & Products Shipped' },
  { value: '12+', label: 'Markets Served Globally', color: 'text-brand' },
  { value: '96%', label: 'Client Retention Rate', color: 'text-aqua' },
  { value: '24h', label: 'Direct Communication Cadence', color: 'text-lime' },
]

export const MANIFESTO =
  '"Great design does more than decorate a screen—it removes doubt, sharpens positioning, and makes choosing you effortless."'

export const AGENCY_COMPARISON = {
  typical: {
    eyebrow: 'Typical Agency',
    title: 'Slow handoffs & disconnected deliverables',
    points: [
      'Generic templates dressed up with surface tweaks',
      'Siloed teams where design ignores conversion & speed',
      'Weeks of silence between status updates',
    ],
  },
  nexzen: {
    eyebrow: 'Nexzen Digital',
    title: 'Unified strategy, design & shipping',
    points: [
      'Bespoke systems tailored to your exact buyer journey',
      'Brand, UI/UX, development, and growth aligned under one roof',
      'Transparent milestones and rapid iteration',
    ],
  },
}

export const PODS = [
  { label: 'POD 01', color: 'text-brand', title: 'Strategy & Positioning', text: 'Defines category angles, customer value propositions, and structured growth roadmaps.' },
  { label: 'POD 02', color: 'text-aqua', title: 'Brand & Interface Design', text: 'Crafts cohesive visual systems, editorial layouts, and intuitive digital product flows.' },
  { label: 'POD 03', color: 'text-coral', title: 'Web Engineering & Growth', text: 'Ships fast web builds, SEO structure, social creative, and measurable campaigns.' },
]

export const SERVICES_STATS = [
  { value: '07', label: 'Core Service Disciplines' },
  { value: '2–5 wks', label: 'Typical Project Sprint', color: 'text-brand' },
  { value: '99/100', label: 'Speed & Quality Standard', color: 'text-aqua' },
  { value: '30 Days', label: 'Post-Launch Optimization', color: 'text-lime' },
]

export const ENGAGEMENT_MODELS = [
  {
    label: 'FOCUSED SPRINT',
    labelColor: 'text-fg-3',
    title: 'Single-Scope Build',
    text: 'Ideal for a brand refresh, landing experience, or targeted conversion audit with fixed deliverables.',
    cta: 'Start a Sprint',
    variant: 'secondary',
  },
  {
    label: 'MOST POPULAR',
    labelColor: 'text-brand',
    title: 'Full Launch',
    text: 'End-to-end brand identity, UI/UX design, and full website development ready for public launch.',
    cta: 'Book Full Launch',
    variant: 'primary',
    highlight: true,
  },
  {
    label: 'ONGOING PARTNER',
    labelColor: 'text-aqua',
    title: 'Growth Retainer',
    text: 'Continuous design updates, social creative, SEO improvements, and campaign optimization.',
    cta: 'Apply for Retainer',
    variant: 'secondary',
  },
]

export const CONTACT_STEPS = [
  { n: '01', color: 'text-brand', title: 'Send your brief', text: 'Tell us about your goals, timeline, and what you are building.' },
  { n: '02', color: 'text-aqua', title: 'We respond within 24 hours', text: 'A direct reply from the team with clarifying questions and next steps.' },
  { n: '03', color: 'text-coral', title: 'Scope & kickoff', text: 'Agree on milestones, deliverables, and the engagement model that fits.' },
]

export const SOCIAL_LINKS = [
  { platform: 'Instagram', url: 'https://instagram.com/' },
  { platform: 'Facebook', url: 'https://facebook.com/' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/' },
  { platform: 'Behance', url: 'https://behance.net/' },
  { platform: 'Dribbble', url: 'https://dribbble.com/' },
  { platform: 'YouTube', url: 'https://youtube.com/' },
]