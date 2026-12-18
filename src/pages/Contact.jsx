// ============================================================================
// 1. IMPORTS & LAYOUT CONSTANTS
// ============================================================================
import usePageTitle from '@/hooks/usePageTitle'
import { CONTACT_STEPS } from '@/data/site'
import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import InquiryForm from '@/components/InquiryForm'
import ArrowLink from '@/components/ArrowLink'
import Reveal, { stagger } from '@/components/Reveal'

const INNER_CONTAINER = 'mx-auto w-full max-w-[1500px]'

const FULL_WIDTH_SECTION =
  'w-full bg-[#111111] px-5 text-white sm:px-10 lg:px-16'

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-fg-3">
      <span className="h-px w-7 bg-brand" />
      {children}
    </div>
  )
}

// ============================================================================
// 2. MAIN COMPONENT
// ============================================================================
export default function Contact() {
  usePageTitle('Contact')

  // ==========================================================================
  // 3. RENDER
  // ==========================================================================
  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">
      {/* --- Header --- */}
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar>
          <span className="text-xs font-semibold text-fg-3">
            Start a Conversation
          </span>
        </BackBar>
      </div>

      {/* --- Hero --- */}
      <section className="px-5 pb-20 pt-16 sm:px-10 sm:pb-28 lg:px-16">
        <Reveal>
          <SectionLabel>LET'S MAKE SOMETHING MATTER</SectionLabel>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_340px] lg:items-end">
            <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
              Let's talk
              <br />
              <span className="font-normal italic">possibilities</span>
              <span className="text-brand">.</span>
            </h1>

            <div className="pb-2">
              <p className="text-sm leading-7 text-fg-2 sm:text-base">
                Have a project in mind? Tell us what you're building,
                where you want to go, and how we can help you get there.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-fg-3">
                  New project inquiries
                </span>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
              Tell us about your next big idea
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
              Response within 24 hours
            </span>
          </div>
        </Reveal>
      </section>

      {/* --- Contact form & process --- */}
      <section className="px-5 pb-20 sm:px-10 sm:pb-28 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Inquiry form column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-8">
                <SectionLabel>01 / YOUR PROJECT</SectionLabel>

                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.06em] text-fg sm:text-4xl">
                  Tell us what you're
                  <span className="font-normal italic"> thinking.</span>
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-fg-2">
                  The more we understand your goals, the better we can
                  shape the right solution for your business.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="surface-card rounded-2xl p-6 sm:p-9">
                <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-6">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                      New Inquiry
                    </div>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-fg">
                      Project brief
                    </h3>
                  </div>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-fg-3">
                    Let's begin
                  </span>
                </div>

                <InquiryForm idPrefix="contact" source="contact_page" />
              </div>
            </Reveal>
          </div>

          {/* Process sidebar */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <SectionLabel>02 / THE PROCESS</SectionLabel>

                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.06em] text-fg sm:text-4xl">
                  What happens
                  <span className="font-normal italic"> next.</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-fg-2">
                  A straightforward process designed to turn your
                  first conversation into meaningful progress.
                </p>
              </Reveal>

              <div className="mt-10 border-y border-line">
                {CONTACT_STEPS.map((step, index) => (
                  <Reveal
                    key={step.n}
                    delay={stagger(index)}
                    className="flex gap-5 border-b border-line py-7 last:border-b-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-xs font-bold text-fg-3">
                      {step.n}
                    </div>

                    <div className="pt-1">
                      <div className="text-base font-bold text-fg">
                        {step.title}
                      </div>

                      <p className="mt-2 text-sm leading-7 text-fg-2">
                        {step.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className="mt-8 flex flex-col gap-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-fg-3">
                  Get to know our work
                </span>

                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  <ArrowLink to="/work">See our work</ArrowLink>
                  <ArrowLink to="/services">Explore services</ArrowLink>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* --- Closing section --- */}
      <section className={`${FULL_WIDTH_SECTION} py-20 sm:py-28`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>
              <span className="text-white/55">The next step</span>
            </SectionLabel>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_300px] lg:items-end">
              <h2 className="max-w-5xl text-4xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
                Great work starts with
                <span className="font-normal italic text-white/45">
                  {' '}a conversation.
                </span>
              </h2>

              <p className="text-sm leading-7 text-white/50">
                Every ambitious project begins somewhere.
                Let's make your first step count.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}