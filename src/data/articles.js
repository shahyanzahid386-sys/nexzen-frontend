// Journal articles — content carried over verbatim from the original site.
export const articles = [
  {
    "slug": "clarity-converts-better-than-clutter",
    "title": "Why Editorial Clarity Converts Better Than Visual Clutter",
    "category": "Design",
    "date": "Dec 10, 2026",
    "readTime": "5 min read",
    "excerpt": "How disciplined spacing, clear hierarchy, and focused calls to action turn casual browsers into confident buyers.",
    "image": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
    "content": [
      "Many digital storefronts try to win attention by stacking banners, pop-ups, and competing badges above the fold. In practice, visual noise slows decision-making and erodes perceived quality.",
      "Editorial clarity starts with hierarchy: one unmistakable headline, a concise value statement, and generous breathing room so every element earns its place.",
      "When paired with fast performance and transparent pricing or product details, calm interfaces consistently outperform loud templates in both trust and conversion rate."
    ]
  },
  {
    "slug": "positioning-before-pixels",
    "title": "Positioning Before Pixels: Building Brands That Command Price",
    "category": "Brand Strategy",
    "date": "Nov 28, 2026",
    "readTime": "6 min read",
    "excerpt": "Before picking fonts or color palettes, define the exact tension your brand resolves for high-value customers.",
    "image": "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80",
    "content": [
      "A logo cannot rescue unclear positioning. If prospects cannot tell within five seconds who you serve and why your approach differs, they compare you purely on price.",
      "Strong brand positioning sharpens your category narrative, clarifies proof points, and aligns product design, messaging, and sales conversations around a single promise.",
      "Once the strategic core is locked, visual identity and web engineering become multipliers rather than guesswork."
    ]
  },
  {
    "slug": "speed-and-structure-in-modern-web",
    "title": "Speed, Structure, and Search: Engineering Websites Built to Scale",
    "category": "Digital",
    "date": "Nov 14, 2026",
    "readTime": "4 min read",
    "excerpt": "Clean semantic structure, responsive layouts, and search-ready architecture keep your digital flagship fast as your catalog grows.",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "content": [
      "A great-looking site that takes four seconds to respond on mobile loses momentum before the story even begins.",
      "Modern web builds should pair clean component structure and accessible markup with lightweight assets, clear page routing, and measurable conversion events.",
      "When design, performance, and SEO foundations work together from day one, organic traffic and paid campaigns both convert more efficiently."
    ]
  }
]

export const getArticle = (slug) => articles.find((a) => a.slug === slug)

export const getNextArticle = (slug) => {
  const i = articles.findIndex((a) => a.slug === slug)
  return i === -1 ? undefined : articles[(i + 1) % articles.length]
}

export const articleCategories = [...new Set(articles.map((a) => a.category))]
