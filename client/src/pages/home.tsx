import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, ChevronDown, Phone, Globe, BarChart3, Users } from "lucide-react";
import Nav from "@/components/nav";
import Footer from "@/components/footer";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const services = [
  {
    icon: <Users size={22} className="text-[#7FFFD4]" />,
    title: "CRM Setup & Automation",
    description: "Never lose a lead again. We build and automate your entire customer pipeline — from first contact to signed contract — so nothing falls through the cracks.",
    href: "/services#crm",
  },
  {
    icon: <BarChart3 size={22} className="text-[#7FFFD4]" />,
    title: "Ads & Social Media",
    description: "Most trades businesses have never touched digital marketing. We open that door — automated campaigns, social presence, and lead generation that runs while you work.",
    href: "/services#marketing",
  },
  {
    icon: <Phone size={22} className="text-[#7FFFD4]" />,
    title: "AI Voice Agents",
    description: "Automated voice systems that handle incoming calls, follow-ups, and customer interactions — without hiring more staff or missing a single opportunity.",
    href: "/services#voice",
  },
  {
    icon: <Globe size={22} className="text-[#7FFFD4]" />,
    title: "Website Builds",
    description: "Professional, fast, conversion-focused websites. (You're looking at one right now — want something like this for your business? That's exactly what we build.)",
    href: "/services#websites",
  },
];

const faqs = [
  {
    q: "Do I need to understand AI for this to work?",
    a: "Not even a little. Our job is to understand it so you don't have to. You tell us what's slowing you down or what goals you're chasing — we figure out the right tools and set everything up. You just use it.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most clients start seeing measurable improvements within the first 30 to 60 days — faster response times, fewer lost leads, more consistent marketing. Some wins happen in the first week. It depends on what we're building.",
  },
  {
    q: "What does this actually cost?",
    a: "It varies by project, but we work with small business budgets — not enterprise pricing. The best first step is a free call where we learn about your business and give you a clear picture of what's involved before any commitment.",
  },
  {
    q: "We've tried technology before and it didn't stick. Why is this different?",
    a: "Because most technology is built by people who've never run a trades business. We're not selling you software — we're setting up systems that fit the way you actually work, then staying with you to make sure it holds.",
  },
  {
    q: "We're a small operation. Is this for businesses like ours?",
    a: "Especially for businesses like yours. Larger companies have entire IT departments. You don't — and that gap is exactly where we fit. AI tools are finally accessible to small businesses, but only if someone helps you use them right.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We have deep familiarity with trades: construction, plumbing, contracting, cement work, landscaping, and related fields. That said, if you're a small or mid-size business owner of any kind who feels behind on AI, we'd love to talk.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#111111]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav />

      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 dot-grid overflow-hidden" data-testid="section-hero">
        {/* Aquamarine center glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#7FFFD4]/[0.06] rounded-full blur-[140px] pointer-events-none" />
        {/* Warm peach edge tint */}
        <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-[#FAD6A5]/[0.03] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

        <div className="relative max-w-6xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 bg-white/[0.05] border border-white/[0.1] rounded-full px-4 py-1.5 mb-8" data-testid="badge-hero">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4] inline-block animate-pulse" />
            <span className="text-[#FAD6A5]/60 text-xs font-medium tracking-wide">Now accepting founding clients</span>
          </div>

          <h1
            className="text-[#FAD6A5] text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="heading-hero"
          >
            Smarter Tools. Stronger Business.<br />
            <span className="text-[#7FFFD4]">People Creating the Future.</span>
          </h1>

          <p className="text-[#FAD6A5]/60 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" data-testid="text-hero-sub">
            While you build the world, we handle the tech. Enki Solutions helps companies use AI to win more work, provide elite service, and experience faster growth. We handle the tech. You focus on building a better future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="cta-hero">
            <Button
              asChild
              size="lg"
              className="bg-[#7FFFD4] text-[#111111] font-semibold px-8 rounded-md"
              data-testid="button-hero-book-call"
            >
              <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-[#FAD6A5] bg-transparent font-semibold px-8 rounded-md"
              data-testid="button-hero-services"
            >
              <Link href="/services">
                See Our Services <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <ChevronDown size={20} className="text-[#FAD6A5]" />
        </div>
      </section>

      {/* ─── Pain Point ───────────────────────────────────── */}
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-pain">
        {/* Left-side amber warmth */}
        <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FAD6A5]/[0.04] rounded-full blur-[120px] pointer-events-none" />
        {/* Faint horizontal rule at top */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

        <div className="max-w-4xl mx-auto relative z-10">
          <RevealSection>
            <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-6">Sound familiar?</p>
          </RevealSection>

          <RevealSection delay={100}>
            <h2
              className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold leading-tight mb-10"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-pain"
            >
              You know AI is changing everything.
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <RevealSection delay={150}>
              <div className="space-y-6">
                <p className="text-[#FAD6A5]/70 text-lg leading-relaxed">
                  You've heard about it. Maybe tried something. But nothing stuck. Your team is still buried in repetitive work. Leads still fall through the cracks. Marketing still feels out of reach.
                </p>
                <p className="text-[#FAD6A5]/70 text-lg leading-relaxed">
                  Meanwhile, you're spending your evenings on admin instead of with your family. Answering the same questions over and over. Chasing down estimates that never turned into jobs.
                </p>
                <p className="text-[#FAD6A5] text-lg leading-relaxed font-medium">
                  You're not behind. You're just stuck where everyone gets stuck.
                </p>
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <div className="space-y-4">
                {[
                  "Leads come in but nobody follows up in time",
                  "You're quoting jobs but losing track of where they stand",
                  "Your competitors are showing up online and you're not",
                  "Phones ring after hours with no one to answer them",
                  "Repetitive tasks eat hours you don't have",
                  "You know something has to change — but what?",
                ].map((pain, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 bg-white/[0.03] border border-white/[0.06] rounded-md"
                    data-testid={`pain-item-${i}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4]/60 mt-2 flex-shrink-0" />
                    <span className="text-[#FAD6A5]/60 text-sm leading-relaxed">{pain}</span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>

          <RevealSection delay={250}>
            <div className="mt-14 pt-10 border-t border-white/[0.06]">
              <p className="text-[#FAD6A5] text-xl sm:text-2xl font-semibold leading-relaxed max-w-3xl">
                That's why Enki Solutions exists — to close that gap between where you are and where AI can take you.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── About / Philosophy ───────────────────────────── */}
      <section className="relative py-28 px-6 bg-[#0d0d0d] dot-grid overflow-hidden" data-testid="section-about">
        {/* Three faint vertical lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent pointer-events-none" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-white/[0.03] to-transparent pointer-events-none" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent pointer-events-none" />
        {/* Right-side cool glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] bg-[#7FFFD4]/[0.025] blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <RevealSection>
                <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-5">About Enki Solutions</p>
                <h2
                  className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold leading-tight mb-8"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  data-testid="heading-about"
                >
                  Built on creativity<br />and wisdom.
                </h2>
                <div className="space-y-5">
                  <p className="text-[#FAD6A5]/70 text-lg leading-relaxed">
                    Enki is the ancient Sumerian god of creation and wisdom — a builder who believed that knowledge should be used to help people flourish. That's not just a name. It's a philosophy.
                  </p>
                  <p className="text-[#FAD6A5]/70 text-base leading-relaxed">
                    We believe AI should serve people, not replace them. The goal isn't to automate away the human element — it's to give you back the time and energy to do what you do best, and let the machines handle the rest.
                  </p>
                  <p className="text-[#FAD6A5]/70 text-base leading-relaxed">
                    My name is Benjamin Rytting. I founded Enki Solutions because I kept seeing the same problem: small business owners who were good at their craft but drowning in the operational side. The tools to fix that exist. Most people just need a trusted guide to actually use them.
                  </p>
                  <p className="text-[#FAD6A5] text-base leading-relaxed font-medium">
                    That's what I do. No jargon. No hype. Just practical AI that fits your business and actually works.
                  </p>
                </div>
              </RevealSection>
            </div>

            <div className="lg:col-span-2">
              <RevealSection delay={150}>
                <div className="space-y-4">
                  {[
                    { label: "Creativity", desc: "We approach every business with fresh eyes and build what fits — not what's easiest to sell." },
                    { label: "Wisdom", desc: "We choose the right tool for the right job, not the flashiest one." },
                    { label: "Humanity", desc: "AI should make your work more human, not less. We never lose sight of that." },
                  ].map((value, i) => (
                    <div key={i} className="p-5 bg-white/[0.03] border border-white/[0.07] rounded-md" data-testid={`value-card-${i}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-2 h-2 rounded-full bg-[#7FFFD4]" />
                        <p className="text-[#FAD6A5] text-sm font-semibold">{value.label}</p>
                      </div>
                      <p className="text-[#FAD6A5]/50 text-sm leading-relaxed">{value.desc}</p>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services Overview ────────────────────────────── */}
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-services">
        {/* Bottom-center aquamarine pool */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#7FFFD4]/[0.04] rounded-full blur-[130px] pointer-events-none" />
        {/* Diagonal faint rectangle outlines */}
        <div className="absolute top-12 right-12 w-40 h-24 border border-white/[0.035] rounded-sm rotate-6 pointer-events-none" />
        <div className="absolute bottom-16 left-16 w-28 h-16 border border-white/[0.025] rounded-sm -rotate-3 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <div className="max-w-6xl mx-auto relative z-10">
          <RevealSection>
            <div className="text-center mb-16">
              <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-4">What We Do</p>
              <h2
                className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="heading-services"
              >
                Services built for<br />real businesses.
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <RevealSection key={i} delay={i * 80}>
                <div
                  className="group p-7 bg-white/[0.025] border border-white/[0.07] rounded-md hover-elevate transition-all duration-300"
                  data-testid={`service-card-${i}`}
                >
                  <div className="w-10 h-10 bg-[#7FFFD4]/10 rounded-md flex items-center justify-center mb-5">
                    {service.icon}
                  </div>
                  <h3 className="text-[#FAD6A5] text-lg font-semibold mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {service.title}
                  </h3>
                  <p className="text-[#FAD6A5]/55 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <Link href={service.href} data-testid={`link-service-learn-more-${i}`}>
                    <span className="text-[#7FFFD4] text-sm font-medium hover:text-[#afffec] transition-colors cursor-pointer inline-flex items-center gap-1">
                      Learn more <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={200}>
            <div className="text-center mt-10">
              <Button
                asChild
                variant="outline"
                className="border-white/20 text-[#FAD6A5] bg-transparent font-semibold px-8 rounded-md"
                data-testid="button-view-all-services"
              >
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── Fourth Wall ──────────────────────────────────── */}
      <section className="relative py-16 px-6 dot-grid overflow-hidden" data-testid="section-fourth-wall">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7FFFD4]/[0.03] via-transparent to-[#FAD6A5]/[0.02] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <RevealSection>
            <div className="relative p-8 sm:p-12 bg-[#7FFFD4]/[0.07] border border-[#7FFFD4]/25 rounded-md overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#7FFFD4]/5 rounded-full blur-[60px] pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <p className="text-[#7FFFD4] text-xs font-semibold uppercase tracking-widest mb-3">Meta moment</p>
                  <h3
                    className="text-[#FAD6A5] text-2xl sm:text-3xl font-bold mb-3"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    data-testid="heading-fourth-wall"
                  >
                    Want a website like this one?
                  </h3>
                  <p className="text-[#FAD6A5]/60 text-base leading-relaxed">
                    Building fast, professional, conversion-focused websites for businesses like yours is one of our core services. What you're looking at right now? That's exactly the kind of work we do.
                  </p>
                </div>
                <Button
                  asChild
                  className="bg-[#7FFFD4] text-[#111111] font-semibold px-7 flex-shrink-0 rounded-md"
                  data-testid="button-fourth-wall-contact"
                >
                  <Link href="/contact">Let's Build Yours</Link>
                </Button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── Social Proof ─────────────────────────────────── */}
      <section className="relative py-28 px-6 bg-[#0d0d0d] dot-grid overflow-hidden" data-testid="section-social-proof">
        {/* Warm peach top-center gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FAD6A5]/[0.03] rounded-full blur-[100px] pointer-events-none" />
        {/* Rotated rectangle corner accents */}
        <div className="absolute top-8 right-8 w-36 h-36 border border-white/[0.03] rotate-12 pointer-events-none" />
        <div className="absolute bottom-8 left-8 w-52 h-20 border border-white/[0.025] -rotate-6 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <RevealSection>
            <div className="inline-flex items-center gap-2 bg-[#7FFFD4]/10 border border-[#7FFFD4]/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4] inline-block" />
              <span className="text-[#7FFFD4] text-xs font-semibold tracking-wide uppercase">Early Access</span>
            </div>
            <h2
              className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-social-proof"
            >
              Currently accepting<br />founding clients.
            </h2>
            <p className="text-[#FAD6A5]/60 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
              Be among the first businesses to experience Enki Solutions. Founding clients receive personal attention, priority scheduling, and partnership pricing as we build something great together.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              { stat: "100%", label: "Focus on your success" },
              { stat: "48hr", label: "Average response time" },
              { stat: "Free", label: "Discovery call — always" },
            ].map((item, i) => (
              <RevealSection key={i} delay={i * 80}>
                <div className="p-6 bg-white/[0.03] border border-white/[0.07] rounded-md" data-testid={`stat-card-${i}`}>
                  <p
                    className="text-[#7FFFD4] text-3xl font-bold mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    data-testid={`stat-value-${i}`}
                  >
                    {item.stat}
                  </p>
                  <p className="text-[#FAD6A5]/50 text-sm">{item.label}</p>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={200}>
            <div className="p-8 bg-white/[0.02] border border-white/[0.06] rounded-md italic">
              <p className="text-[#FAD6A5]/50 text-base leading-relaxed mb-3">
                "Testimonials from founding clients coming soon. If you'd like to be featured here, reach out — we'd love to earn that spot."
              </p>
              <p className="text-[#FAD6A5]/30 text-sm">— Enki Solutions</p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────── */}
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-faq">
        {/* Left-to-right horizontal gradient sweep */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#7FFFD4]/[0.02] via-transparent to-[#FAD6A5]/[0.02] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        {/* Stacked rectangle lines on the right */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-[0.04] pointer-events-none">
          {[120, 80, 100, 60, 90].map((w, i) => (
            <div key={i} style={{ width: w }} className="h-px bg-white" />
          ))}
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <RevealSection>
            <div className="text-center mb-14">
              <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-4">Common Questions</p>
              <h2
                className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="heading-faq"
              >
                You probably have<br />a few questions.
              </h2>
            </div>
          </RevealSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <RevealSection key={i} delay={i * 60}>
                <div
                  className="border border-white/[0.07] rounded-md overflow-hidden"
                  data-testid={`faq-item-${i}`}
                >
                  <button
                    className="w-full text-left p-6 flex items-start justify-between gap-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    data-testid={`button-faq-${i}`}
                  >
                    <span className="text-[#FAD6A5] font-medium text-sm leading-relaxed pr-4">{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#7FFFD4] flex-shrink-0 mt-0.5 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 pt-0 bg-white/[0.015]" data-testid={`faq-answer-${i}`}>
                      <p className="text-[#FAD6A5]/60 text-sm leading-relaxed border-t border-white/[0.05] pt-5">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ────────────────────────────────────── */}
      <section className="relative py-28 px-6 bg-[#0d0d0d] dot-grid overflow-hidden" data-testid="section-final-cta">
        {/* Strong aquamarine bottom glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#7FFFD4]/[0.07] rounded-full blur-[120px] pointer-events-none" />
        {/* Corner rectangle accents */}
        <div className="absolute top-6 left-6 w-20 h-20 border border-white/[0.04] pointer-events-none" />
        <div className="absolute top-6 right-6 w-20 h-20 border border-white/[0.04] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7FFFD4]/[0.15] to-transparent" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <RevealSection>
            <h2
              className="text-[#FAD6A5] text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-final-cta"
            >
              Stop surviving the AI revolution.<br />
              <span className="text-[#7FFFD4]">Start leading it.</span>
            </h2>
            <p className="text-[#FAD6A5]/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              The first conversation is free. No pitch, no pressure. Just a straightforward conversation about your business and whether we can help.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#7FFFD4] text-[#111111] font-semibold px-10 rounded-md text-base"
              data-testid="button-final-cta"
            >
              <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                Book Your Free Call <ArrowRight size={16} className="ml-2" />
              </a>
            </Button>
            <p className="mt-4 text-[#FAD6A5]/30 text-xs">No commitment. No pressure. Just a conversation.</p>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
