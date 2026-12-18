// ============================================================================
// 1. IMPORTS & SUPABASE FETCH CONFIG
// ============================================================================
import { useEffect, useState } from 'react'
import usePageTitle from '@/hooks/usePageTitle'
import { useInquiry } from '@/context/InquiryContext'
import { supabase } from '@/lib/supabase'
import { SERVICES as fallbackServices } from '@/data/services'
import { ENGAGEMENT_MODELS } from '@/data/site'
import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import Button from '@/components/Button'
import Reveal, { stagger } from '@/components/Reveal'

// ============================================================================
// 2. STATIC SECTION DATA & LAYOUT HELPERS
// ============================================================================
const CAPABILITIES = [
  {
    number: '01',
    title: 'Strategy & Discovery',
    text: 'We understand your business, audience and goals before creating a digital direction that makes sense.',
    items: ['Business research', 'Market positioning', 'Digital strategy', 'Growth planning'],
  },
  {
    number: '02',
    title: 'Creative & Design',
    text: 'We build distinctive visual experiences that communicate your brand and make your business memorable.',
    items: ['Brand identity', 'UI/UX design', 'Creative direction', 'Visual systems'],
  },
  {
    number: '03',
    title: 'Development & Technology',
    text: 'We turn ideas into functional digital products with thoughtful design and reliable technology.',
    items: ['Website development', 'E-commerce solutions', 'Web applications', 'Performance optimisation'],
  },
  {
    number: '04',
    title: 'Marketing & Growth',
    text: 'We help brands reach the right audience, build visibility and turn attention into measurable results.',
    items: ['SEO strategy', 'Social media marketing', 'Paid campaigns', 'Conversion optimisation'],
  },
]

const EXPERTISE = [
  'Brand Strategy',
  'Visual Identity',
  'UI/UX Design',
  'Web Development',
  'E-commerce',
  'Search Engine Optimisation',
  'Social Media',
  'Digital Advertising',
  'Content Strategy',
  'Conversion Optimisation',
  'Performance Marketing',
  'Digital Consulting',
]

const INDUSTRIES = [
  { number: '01', name: 'E-commerce & Retail', text: 'Digital storefronts and shopping experiences designed to turn visitors into customers.' },
  { number: '02', name: 'Technology & SaaS', text: 'Digital products and brand experiences for technology-driven businesses.' },
  { number: '03', name: 'Professional Services', text: 'Credible digital identities that communicate expertise and build trust.' },
  { number: '04', name: 'Lifestyle & Fashion', text: 'Distinctive visual experiences that give modern brands a recognisable identity.' },
  { number: '05', name: 'Startups & Founders', text: 'A strong digital foundation for new businesses ready to enter the market.' },
  { number: '06', name: 'Corporate Businesses', text: 'Scalable digital solutions for established businesses and growing organisations.' },
]

const PROCESS = [
  { number: '01', title: 'Discover', text: 'We learn about your business, goals, audience and challenges to understand what success looks like.' },
  { number: '02', title: 'Define', text: 'We establish the strategy, creative direction, project scope and priorities.' },
  { number: '03', title: 'Create', text: 'Our team develops the design, content and digital experience around the agreed direction.' },
  { number: '04', title: 'Develop', text: 'We bring the approved experience to life with careful implementation and testing.' },
  { number: '05', title: 'Launch', text: 'We prepare your project for launch and make sure everything works as intended.' },
  { number: '06', title: 'Improve', text: 'We identify opportunities to improve performance and support your continued growth.' },
]

const APPROACH = [
  {
    number: '01',
    title: 'Understand first',
    text: 'We take the time to understand your goals, challenges and audience before recommending a direction.',
  },
  {
    number: '02',
    title: 'Think beyond design',
    text: 'Every creative and technical decision should support a clear business objective.',
  },
  {
    number: '03',
    title: 'Build for tomorrow',
    text: 'We create thoughtful solutions with flexibility, usability and future growth in mind.',
  },
]

const WHY_NEXZEN = [
  ['Thoughtful strategy', 'We start with understanding, not assumptions.'],
  ['Creative thinking', 'We look for ideas that make your business stand apart.'],
  ['Connected execution', 'Strategy, design and technology work together.'],
  ['Clear communication', 'You stay informed throughout the project.'],
  ['Long-term perspective', 'We consider how your digital presence can evolve.'],
]

const FAQS = [
  {
    question: 'What services does Nexzen Digital offer?',
    answer: 'We offer branding, creative design, website development, UI/UX design, SEO and digital marketing services. The right combination depends on your business goals.',
  },
  {
    question: 'Can I hire Nexzen for just one service?',
    answer: 'Yes. You can work with us on an individual project or combine multiple services into a complete digital solution.',
  },
  {
    question: 'How long does a project take?',
    answer: 'Timelines depend on the scope, complexity and requirements of your project. We define the expected timeline before work begins.',
  },
  {
    question: 'Do you work with startups and established businesses?',
    answer: 'Yes. We work with businesses at different stages, from new startups building their identity to established brands improving their digital presence.',
  },
  {
    question: 'How do we get started?',
    answer: 'Simply send us an inquiry with a little information about your business and requirements. We will discuss your goals and the best way to move forward.',
  },
]

const FULL_WIDTH_SECTION =
  'relative left-1/2 w-screen -translate-x-1/2 bg-[#111111] px-5 text-white sm:px-10 lg:px-16'

const INNER_CONTAINER = 'mx-auto w-full max-w-[1500px]'

function SectionLabel({ children }) {
  return (
    <span className="text-xs font-bold tracking-[0.25em] text-aqua uppercase">
      {children}
    </span>
  )
}

// ============================================================================
// 3. MAIN COMPONENT & SUPABASE SERVICES FETCH
// ============================================================================
export default function Services() {
  usePageTitle('Services')

  const { openInquiry } = useInquiry()
  const [services, setServices] = useState(fallbackServices)

  // --- Fetch services from Supabase with static fallback ---
  useEffect(() => {
    let active = true

    async function loadServices() {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: true })

      if (!active || error || !Array.isArray(data) || data.length === 0) return

      const published = data.filter((row) =>
        row.published === undefined ? true : Boolean(row.published)
      )
      if (published.length > 0) {
        setServices(published)
      }
    }

    loadServices()
    return () => {
      active = false
    }
  }, [])

  // ==========================================================================
  // 4. RENDER
  // ==========================================================================
  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">
      {/* --- Top bar --- */}
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar>
          <span className="text-xs font-semibold text-fg-3">
            Start a Conversation
          </span>
        </BackBar>
      </div>

      {/* --- 01 Hero --- */}
      <section className="px-5 pb-24 pt-16 sm:px-10 sm:pb-32 sm:pt-24 lg:px-16">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-aqua" />
            <span className="text-xs font-bold tracking-[0.25em] text-aqua uppercase">
              Our Services
            </span>
          </div>

          <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
            We build
            <br />
            <span className="font-normal italic">digital</span> that
            <br />
            moves you<span className="text-brand">.</span>
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-fg-2 sm:text-xl">
              From the first idea to the final experience, we bring strategy,
              creativity and technology together to help businesses move forward.
            </p>

            <div className="flex flex-col gap-5 md:items-end">
              <p className="max-w-md text-sm leading-relaxed text-fg-3 md:text-right">
                Thoughtful digital solutions. Meaningful brand experiences.
                A clearer direction for your business.
              </p>

              <a
                href="#services-list"
                className="group inline-flex items-center gap-4 text-sm font-bold text-fg"
              >
                Explore our services
                <span className="transition-transform group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* --- 02 Introduction --- */}
      <section
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-20 sm:py-28`}
      >
        <div className={`${INNER_CONTAINER} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Reveal>
            <SectionLabel>01 / Our Philosophy</SectionLabel>

            <h2 className="mt-8 text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">
              Good work starts with
              <span className="font-normal italic text-white/50">
                {' '}understanding.
              </span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="space-y-6 pt-2 lg:pt-16">
              <p className="text-lg leading-relaxed text-white/75">
                Every business has a different story, a different audience and
                a different ambition. That's why we don't believe in one-size-fits-all
                digital solutions.
              </p>

              <p className="leading-relaxed text-white/55">
                At Nexzen Digital, we bring together creative thinking,
                technical expertise and strategic execution to create solutions
                that serve a real purpose. Our focus is not simply on making
                things look good. It's on making them work better.
              </p>

              <button
                type="button"
                onClick={() => openInquiry()}
                className="group inline-flex items-center gap-4 border-b border-white/40 pb-2 text-sm font-semibold transition-colors hover:border-aqua hover:text-aqua"
              >
                Let's discuss your project
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- 03 Live Services List --- */}
      <section
        id="services-list"
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-20 sm:py-28`}
      >
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>02 / What We Do</SectionLabel>

            <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl">
                Digital services
                <br />
                <span className="font-normal italic text-white/50">
                  built for growth.
                </span>
              </h2>

              <p className="max-w-md text-sm leading-7 text-white/60 md:justify-self-end">
                From building your brand identity to developing digital
                experiences and growing your online presence, we bring
                everything together under one roof.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
            {services.map((service, i) => (
              <Reveal key={service.id || service.title} delay={stagger(i % 3)}>
                <div className="grid gap-6 py-9 md:grid-cols-[80px_1fr_1fr] md:gap-10">
                  <span className="text-sm font-semibold text-aqua">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
                      {service.description || service.summary}
                    </p>
                  </div>

                  <div className="flex items-start md:justify-end">
                    <button
                      type="button"
                      onClick={() => openInquiry(service.title)}
                      className="group inline-flex items-center gap-4 border-b border-white/30 pb-2 text-sm font-semibold text-white transition-colors hover:border-aqua hover:text-aqua"
                    >
                      Discuss this service
                      <span className="transition-transform group-hover:translate-x-1">
                        ↗
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 04 Capabilities --- */}
      <section
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-24 sm:py-32`}
      >
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>03 / Our Capabilities</SectionLabel>

            <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.065em] sm:text-6xl">
              Everything working
              <span className="font-normal italic text-white/50">
                {' '}together.
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-white/55">
              Our capabilities cover the key stages of building a strong
              digital presence, from initial thinking to ongoing growth.
            </p>
          </Reveal>

          <div className="mt-16 divide-y divide-white/15 border-y border-white/15">
            {CAPABILITIES.map((item, i) => (
              <Reveal key={item.number} delay={stagger(i)}>
                <div className="grid gap-6 py-9 md:grid-cols-[80px_1fr_1fr] md:gap-10">
                  <span className="text-sm font-semibold text-aqua">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
                      {item.text}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 content-start gap-3">
                    {item.items.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/15 px-3 py-3 text-xs text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 05 Expertise --- */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionLabel>04 / Our Expertise</SectionLabel>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.065em] text-fg sm:text-6xl">
              Skills with
              <span className="font-normal italic"> purpose.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-fg-2">
              We combine different areas of expertise to create a connected
              digital experience instead of isolated solutions.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {EXPERTISE.map((item, i) => (
              <Reveal key={item} delay={stagger(i % 3)}>
                <div className="flex min-h-24 items-end border border-line p-4 transition-colors hover:border-brand sm:min-h-32 sm:p-5">
                  <span className="text-sm font-semibold leading-snug text-fg">
                    {item}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 06 Approach --- */}
      <section className={`${FULL_WIDTH_SECTION} py-24 sm:py-32`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>05 / How We Think</SectionLabel>

            <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.065em] sm:text-6xl">
              Not just another
              <span className="font-normal italic text-white/50">
                {' '}agency approach.
              </span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-0 md:grid-cols-3">
            {APPROACH.map((item, i) => (
              <Reveal key={item.number} delay={stagger(i)}>
                <div className="border-t border-white/20 py-8 md:mr-8">
                  <span className="text-sm font-bold text-aqua">
                    {item.number}
                  </span>

                  <h3 className="mt-8 text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 07 Industries --- */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <Reveal>
          <SectionLabel>06 / Who We Work With</SectionLabel>

          <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.065em] text-fg sm:text-6xl">
            Different industries.
            <br />
            <span className="font-normal italic">
              One clear ambition.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-fg-2">
            We work with ambitious businesses across different industries,
            adapting our approach to their unique needs.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 md:grid-cols-2">
          {INDUSTRIES.map((item, i) => (
            <Reveal key={item.number} delay={stagger(i % 2)}>
              <div className="grid grid-cols-[45px_1fr] gap-4 border-t border-line py-8">
                <span className="pt-1 text-xs font-bold text-brand">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-fg">
                    {item.name}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-2">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- 08 Why Nexzen --- */}
      <section
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-24 sm:py-32`}
      >
        <div className={`${INNER_CONTAINER} grid gap-12 lg:grid-cols-2`}>
          <Reveal>
            <SectionLabel>07 / Why Nexzen</SectionLabel>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.065em] sm:text-6xl">
              A partner in
              <span className="font-normal italic text-white/50">
                {' '}your progress.
              </span>
            </h2>
          </Reveal>

          <div>
            {WHY_NEXZEN.map(([title, text], i) => (
              <Reveal key={title} delay={stagger(i)}>
                <div className="flex gap-5 border-t border-white/15 py-6">
                  <span className="text-xs font-bold text-aqua">
                    0{i + 1}
                  </span>

                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 09 Process --- */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <Reveal>
          <SectionLabel>08 / Our Process</SectionLabel>

          <h2 className="mt-6 text-4xl font-semibold tracking-[-0.065em] text-fg sm:text-6xl">
            From idea to impact<span className="text-brand">.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-fg-2">
            A clear and collaborative process keeps every project moving
            in the right direction.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((item, i) => (
            <Reveal key={item.number} delay={stagger(i % 3)}>
              <div className="border-t border-line py-8">
                <span className="text-xs font-bold tracking-widest text-brand">
                  STEP {item.number}
                </span>

                <h3 className="mt-8 text-2xl font-semibold text-fg">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-fg-2">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- 10 Engagement Models --- */}
      <section className={`${FULL_WIDTH_SECTION} py-24 sm:py-32`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>09 / Working Together</SectionLabel>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.065em] sm:text-6xl">
              Built around your needs<span className="text-brand">.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/50">
              Whether you need a focused project or ongoing creative support,
              we offer flexible ways to work together.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal key={model.title} delay={stagger(i)} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between gap-8 border p-7 sm:p-9 ${model.highlight ? 'border-aqua' : 'border-white/15'
                    }`}
                >
                  <div>
                    <span className={`text-xs font-bold ${model.labelColor}`}>
                      {model.label}
                    </span>

                    <h3 className="mt-6 text-2xl font-semibold">
                      {model.title}
                    </h3>

                    <p className="mt-5 text-sm leading-relaxed text-white/55">
                      {model.text}
                    </p>
                  </div>

                  <Button
                    size="block"
                    variant={model.variant}
                    onClick={() => openInquiry()}
                  >
                    {model.cta}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 11 FAQ --- */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionLabel>10 / Common Questions</SectionLabel>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.065em] text-fg sm:text-6xl">
              Things you
              <span className="font-normal italic"> should know.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-2">
              A few answers to help you understand how we work and what to
              expect when starting a project with us.
            </p>
          </Reveal>

          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((faq, i) => (
              <Reveal key={faq.question} delay={stagger(i % 3)}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold text-fg">
                    {faq.question}

                    <span className="text-xl text-brand transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="max-w-2xl pt-5 text-sm leading-relaxed text-fg-2">
                    {faq.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 12 Final CTA --- */}
      <section className={`${FULL_WIDTH_SECTION} mb-10 py-20 sm:py-28`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>11 / Start Something</SectionLabel>

            <h2 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
              Have a project
              <br />
              <span className="font-normal italic text-white/50">
                in mind?
              </span>
            </h2>

            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/20 pt-8 sm:flex-row sm:items-end">
              <p className="max-w-md text-sm leading-relaxed text-white/55">
                Let's turn your ideas into something meaningful.
                Tell us what you're building and let's find the right way forward.
              </p>

              <Button size="block" onClick={() => openInquiry()}>
                Start a conversation ↗
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}