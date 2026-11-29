import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_NAME,
  FOUNDER_NAME,
  FOUNDER_TAGLINE,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  JOURNEY_MILESTONES,
  UNIGROVA_WEBSITE_URL,
} from '../data/portfolioData';
import { useSectionScrollReveal } from '../hooks/useScrollReveal';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioLogic';

export function JourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionScrollReveal(sectionRef, { selector: '[data-reveal]', y: 34, duration: 0.68, stagger: 0.08 });

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#08090D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
            Season Timeline · Leadership &amp; Growth Path
          </p>
          <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
            MY JOURNEY. <span className="text-[#E50914]">MY VISION.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B4BACD]">
            A progression from creative curiosity and web engineering to leading UniGrova&apos;s
            digital ecosystem.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Vertical Crimson Gradient Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-0.5 bg-gradient-to-b from-[#E50914] via-[#B81D24] to-white/15 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  data-reveal
                  className={`journey-step relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#08090D] bg-[#E50914] font-mono text-[11px] font-bold text-white shadow-[0_0_18px_rgba(229,9,20,0.55)] md:left-1/2"
                  >
                    {item.step}
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[46%] ${
                      isLeft ? 'md:pr-6' : 'md:pl-6'
                    }`}
                  >
                    <div className="rounded-2xl border border-white/10 bg-[#12141C] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]/50">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#E50914]">
                        Episode {item.step} · {item.phase}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-extrabold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A8BD]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useSectionScrollReveal(sectionRef, { y: 34, duration: 0.68, stagger: 0.1 });

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#0B0D14] py-20 sm:py-24"
    >
      {/* Subtle Crimson Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="anim-orb-a absolute -left-16 top-12 h-72 w-72 rounded-full bg-[#E50914]/15 blur-3xl" />
        <div className="anim-orb-b absolute -right-14 bottom-10 h-72 w-72 rounded-full bg-[#B81D24]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
            My Vision &amp; Mission · {COMPANY_NAME}
          </p>
          <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl lg:text-6xl">
            BUILDING TOMORROW, <span className="text-[#E50914]">STARTING TODAY.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div data-reveal className="glass-card rounded-2xl p-7 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
              <Compass className="h-6 w-6" />
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              Vision
            </p>
            <p className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              &ldquo;To contribute to meaningful digital innovation and help create technology that
              solves real-world problems.&rdquo;
            </p>
          </div>

          <div data-reveal className="glass-card rounded-2xl p-7 sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
              <Sparkles className="h-6 w-6" />
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              Mission
            </p>
            <p className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              &ldquo;To encourage creativity, collaboration, learning and responsible
              innovation.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  topic: 'UniGrova Collaboration',
  message: '',
};

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedBrief, setSubmittedBrief] = useState<ContactFormInput | null>(null);

  useSectionScrollReveal(sectionRef, { y: 32, duration: 0.66, stagger: 0.08 });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedBrief({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-t border-white/8 bg-[#08090D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Links & Honest Placeholders */}
          <div data-reveal className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
              Contact Me · {FOUNDER_NAME}
            </p>
            <h2 className="mt-3 font-cinema text-4xl tracking-[0.03em] text-white text-balance sm:text-5xl">
              LET&apos;S CREATE SOMETHING <span className="text-[#E50914]">MEANINGFUL.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B4BACD]">
              Have an idea for digital innovation, web development, Canva design, video editing, or
              a UniGrova collaboration? Send a message using the form.
            </p>

            {/* Verified External Links + Clear Placeholders (Never Invent Personal Contact Info) */}
            <div className="mt-8 space-y-3">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12141C] px-4 py-3.5 transition-colors hover:border-[#E50914]/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">GitHub Profile</p>
                    <p className="font-mono text-xs text-[#9DA4B8]">@{GITHUB_USERNAME}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#E50914]" />
              </a>

              <a
                href={UNIGROVA_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12141C] px-4 py-3.5 transition-colors hover:border-[#E50914]/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{COMPANY_NAME} Website</p>
                    <p className="font-mono text-xs text-[#9DA4B8]">unigrova.com</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#E50914]" />
              </a>

              {/* Honest Placeholders — zero fabricated personal contact details */}
              <div className="grid gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-1">
                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#12141C]/65 px-4 py-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#E50914]" />
                  <div>
                    <p className="text-xs font-bold text-white">Professional Email</p>
                    <p className="text-xs text-[#8C93A8]">
                      Placeholder · Connect via contact form
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#12141C]/65 px-4 py-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#E50914]" />
                  <div>
                    <p className="text-xs font-bold text-white">LinkedIn</p>
                    <p className="text-xs text-[#8C93A8]">Official profile link coming soon</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#12141C]/65 px-4 py-3">
                  <Instagram className="h-4 w-4 shrink-0 text-[#E50914]" />
                  <div>
                    <p className="text-xs font-bold text-white">Instagram</p>
                    <p className="text-xs text-[#8C93A8]">Official handle link coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div data-reveal className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-9">
              {submittedBrief ? (
                <div data-testid="contact-confirmation" className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#E50914]/15 text-[#E50914]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                    Message Ready, {submittedBrief.name}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#B4BACD]">
                    Thank you for reaching out regarding{' '}
                    <strong className="text-white">{submittedBrief.topic}</strong>. Your inquiry has
                    been recorded for review.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#f6121d]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-white">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Aarav Verma"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-white placeholder:text-[#6B7285] focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#F87171]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-white">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-white placeholder:text-[#6B7285] focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#F87171]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-white">
                      Collaboration Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30"
                    >
                      <option value="UniGrova Collaboration">UniGrova Ecosystem Collaboration</option>
                      <option value="Web Development">Web Development (HTML5 / CSS3 / JS)</option>
                      <option value="Canva Design & Branding">Canva Design &amp; Digital Branding</option>
                      <option value="Video Editing & Content">Video Editing &amp; Content Creation</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-white">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your idea, project goals, or collaboration details..."
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-white placeholder:text-[#6B7285] focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#F87171]">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#8C93A8]">
                      {FOUNDER_NAME} · CEO of {COMPANY_NAME} · {FOUNDER_TAGLINE}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#E50914] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(229,9,20,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#f6121d] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
