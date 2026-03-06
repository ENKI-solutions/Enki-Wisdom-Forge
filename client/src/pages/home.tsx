import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, ChevronDown, Phone, Globe, BarChart3, Users } from "lucide-react";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Constellation from "@/components/constellation";

function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useCountUp(target: number, duration = 1800, active = false, suffix = "") {
  const [display, setDisplay] = useState("0" + suffix);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active || done) return;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      if (isDecimal) {
        setDisplay(current.toFixed(1) + suffix);
      } else {
        setDisplay(Math.floor(current).toLocaleString() + suffix);
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDone(true);
        if (isDecimal) {
          setDisplay(target.toFixed(1) + suffix);
        } else {
          setDisplay(target.toLocaleString() + suffix);
        }
      }
    }
    requestAnimationFrame(tick);
  }, [active, target, duration, suffix, done]);
  return { display, done };
}

function AnimatedRing({ percent, active, size = 90, strokeWidth = 3 }: { percent: number; active: boolean; size?: number; strokeWidth?: number }) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <svg width={size} height={size} className="absolute -top-1 -left-1" style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(127,255,212,0.08)" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="#7FFFD4" strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={active ? offset : circumference}
        style={{
          transition: active ? `stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1)` : "none",
        }}
      />
    </svg>
  );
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

const painStats = [
  {
    value: 7,
    suffix: "x",
    label: "more likely to qualify a lead if you respond within one hour",
    source: "Harvard Business Review",
    ring: 100,
    accent: false,
  },
  {
    value: 21,
    suffix: "x",
    label: "more likely to lose a lead if response time is 30 minutes instead of 5",
    source: "MIT",
    ring: 100,
    accent: true,
  },
  {
    value: 50,
    suffix: "%",
    label: "of leads never receive any response at all",
    source: "LeadAngel",
    ring: 50,
    accent: false,
  },
  {
    value: 78,
    suffix: "%",
    label: "of customers buy from the first company that responds",
    source: "Teamgate",
    ring: 78,
    accent: true,
  },
  {
    value: 100,
    suffix: "K+",
    prefix: "$",
    label: "in revenue lost per year from leads that never got a response",
    source: "Industry Research",
    ring: null,
    accent: false,
  },
];

function StatBubble({ stat, active, index }: { stat: typeof painStats[0]; active: boolean; index: number }) {
  const { display, done } = useCountUp(stat.value, stat.value > 1000 ? 2200 : 1800, active, stat.suffix);
  const hasRing = stat.ring !== null && stat.ring !== undefined;
  const prefix = (stat as any).prefix || "";

  return (
    <div
      className={`stat-bubble stat-float-in rounded-2xl border border-white/[0.07] p-6 sm:p-7 flex flex-col items-center text-center bg-white/[0.025] ${
        stat.accent ? "lg:scale-105" : ""
      }`}
      style={{ animationDelay: `${index * 120}ms` }}
      data-testid={`stat-bubble-${index}`}
    >
      <div className="relative w-[88px] h-[88px] flex items-center justify-center mb-5">
        {hasRing && <AnimatedRing percent={stat.ring!} active={active} size={92} strokeWidth={3} />}
        {!hasRing && (
          <div className="absolute inset-0 rounded-full border-2 border-[#7FFFD4]/15" />
        )}
        <span
          className={`relative z-10 font-bold text-[#7FFFD4] ${
            stat.value >= 1000 ? "text-xl" : "text-3xl"
          } ${done ? "stat-number-active" : ""}`}
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          data-testid={`stat-value-${index}`}
        >
          {prefix}{display}
        </span>
      </div>

      <p className="text-[#FAD6A5]/70 text-sm leading-relaxed mb-3 max-w-[200px]">
        {stat.label}
      </p>
      <span className="text-[#7FFFD4]/40 text-[10px] font-medium uppercase tracking-widest">
        {stat.source}
      </span>
    </div>
  );
}

function PainSection() {
  const { ref, visible } = useScrollReveal(0.15);

  return (
    <section ref={ref} className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-pain">
      <Constellation
        opacity={0.08}
        points={[[6,18],[14,42],[20,28],[28,55],[10,68],[18,80],[35,65]]}
        connections={[[0,1],[1,2],[2,0],[1,3],[3,4],[4,5],[5,6],[3,6],[2,3]]}
      />
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FAD6A5]/[0.035] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-[#7FFFD4]/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] bg-[#7FFFD4]/[0.015] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <RevealSection>
            <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-5">The reality</p>
          </RevealSection>
          <RevealSection delay={80}>
            <h2
              className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-pain"
            >
              Your business is losing money<br />
              <span className="text-[#7FFFD4]">and you might not even know it.</span>
            </h2>
          </RevealSection>
          <RevealSection delay={120}>
            <p className="text-[#FAD6A5]/55 text-lg leading-relaxed max-w-2xl mx-auto">
              While you're on the job, spending time with loved ones, or even sleeping, you can't answer calls. But customers move on to whoever picks up first.
            </p>
          </RevealSection>
        </div>

        {visible && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-16" data-testid="stat-grid">
            {painStats.map((stat, i) => (
              <StatBubble key={i} stat={stat} active={visible} index={i} />
            ))}
          </div>
        )}

        {!visible && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-16 opacity-0">
            {painStats.map((_, i) => (
              <div key={i} className="h-[260px]" />
            ))}
          </div>
        )}


      </div>
    </section>
  );
}

const tickerLines = [
  "A lead came in while you were on the roof.",
  "The phone rang at midnight.",
  "A quote went out — then silence.",
  "A customer called twice. Then moved on.",
  "Your best day eaten by admin.",
  "Another follow-up fell through the cracks.",
  "A job worth $3,000 — gone.",
  "You got home too late for dinner.",
  "A voicemail you never heard.",
  "A new customer who went with someone else.",
  "An estimate sitting unread in their inbox.",
  "A review you never got a chance to ask for.",
];

const orbData = [
  { x: 8,   y: 20,  size: 77,  aqua: true,  driftAnim: "orb-drift-a", driftDur: 9,  pulseDur: 7,  delay: 0   },
  { x: 72,  y: 65,  size: 53,  aqua: false, driftAnim: "orb-drift-b", driftDur: 12, pulseDur: 9,  delay: 1.8 },
  { x: 42,  y: 80,  size: 36,  aqua: true,  driftAnim: "orb-drift-c", driftDur: 8,  pulseDur: 11, delay: 0.9 },
  { x: 85,  y: 18,  size: 62,  aqua: false, driftAnim: "orb-drift-a", driftDur: 14, pulseDur: 8,  delay: 3.2 },
  { x: 25,  y: 55,  size: 28,  aqua: true,  driftAnim: "orb-drift-b", driftDur: 10, pulseDur: 12, delay: 5.1 },
  { x: 60,  y: 10,  size: 45,  aqua: false, driftAnim: "orb-drift-c", driftDur: 11, pulseDur: 7,  delay: 2.4 },
  { x: 50,  y: 40,  size: 22,  aqua: true,  driftAnim: "orb-drift-a", driftDur: 7,  pulseDur: 10, delay: 4.0 },
  { x: 91,  y: 82,  size: 41,  aqua: false, driftAnim: "orb-drift-b", driftDur: 13, pulseDur: 6,  delay: 1.2 },
  { x: 16,  y: 72,  size: 48,  aqua: false, driftAnim: "orb-drift-c", driftDur: 10, pulseDur: 9,  delay: 3.7 },
  { x: 33,  y: 30,  size: 31,  aqua: true,  driftAnim: "orb-drift-b", driftDur: 9,  pulseDur: 8,  delay: 6.2 },
  { x: 78,  y: 45,  size: 54,  aqua: true,  driftAnim: "orb-drift-a", driftDur: 11, pulseDur: 13, delay: 2.0 },
  { x: 5,   y: 45,  size: 38,  aqua: false, driftAnim: "orb-drift-c", driftDur: 15, pulseDur: 10, delay: 0.5 },
];

function CinematicBridge() {
  const { ref, visible } = useScrollReveal(0.15);
  const doubled = [...tickerLines, ...tickerLines];

  const revealStyle = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    filter: visible ? "blur(0)" : "blur(6px)",
    transition: `opacity 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 900ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <section
      ref={ref}
      className="relative py-28 px-6 sm:px-10 dot-grid overflow-hidden"
      data-testid="section-cinematic"
    >
      <div className="absolute top-0 w-full h-44 bg-gradient-to-b from-[#111111] to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 w-full h-44 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none z-10" />

      {/* ── energy orbs — section-level, full width ── */}
      {orbData.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            transform: "translate(-50%, -50%)",
            background: orb.aqua
              ? `radial-gradient(circle, rgba(127,255,212,0.144) 0%, transparent 70%)`
              : `radial-gradient(circle, rgba(250,214,165,0.112) 0%, transparent 70%)`,
            filter: "blur(20px)",
            animation: `${orb.driftAnim} ${orb.driftDur}s ease-in-out ${orb.delay}s infinite, orb-pulse ${orb.pulseDur}s ease-in-out ${orb.delay * 0.7}s infinite`,
            opacity: visible ? 1 : 0,
            transition: `opacity 1800ms ease ${i * 100}ms`,
            zIndex: 5,
          }}
        />
      ))}

      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-16 lg:gap-20 items-center">

        {/* ── LEFT: story arc focal point ── */}
        <div className="flex flex-col gap-7" data-testid="cinematic-left">

          <div className="flex items-center gap-3" style={revealStyle(0)}>
            <span className="h-px w-8 bg-[#7FFFD4]/40" />
            <span className="text-[#7FFFD4] text-[11px] font-semibold uppercase tracking-[0.45em]">The reality</span>
          </div>

          <h2
            className="font-bold leading-[1.08] tracking-tight text-[#FAD6A5]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              ...revealStyle(120),
            }}
            data-testid="heading-cinematic"
          >
            Meanwhile, you're spending your evenings on admin instead of with your family.
          </h2>

          <p
            className="text-[#FAD6A5]/60 leading-relaxed"
            style={{ fontSize: "clamp(1.05rem, 2vw, 1.25rem)", ...revealStyle(260) }}
          >
            Chasing estimates that never turned into jobs. Calls you missed while you were on site. Leads that went cold before you could follow up.
          </p>

          <p
            className="text-[#FAD6A5] font-medium"
            style={{ fontSize: "clamp(1.05rem, 2vw, 1.2rem)", ...revealStyle(380) }}
          >
            You're not behind. You're just stuck where everyone gets stuck.
          </p>

          <div className="h-px w-16 bg-[#7FFFD4]/25" style={revealStyle(480)} />

          <h3
            className="font-bold leading-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.9rem, 3.8vw, 3rem)",
              ...revealStyle(580),
            }}
          >
            <span className="text-[#FAD6A5]">What if you never missed </span>
            <span className="text-[#7FFFD4]">another lead?</span>
          </h3>

          <p
            className="text-[#FAD6A5]/50"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.15rem)", ...revealStyle(720) }}
          >
            That's not a hypothetical. That's what we build.
          </p>
        </div>

        {/* ── RIGHT: ticker ── */}
        <div className="relative flex items-center justify-center" data-testid="cinematic-right">
          <div
            className="relative z-10 w-full overflow-hidden select-none"
            style={{
              height: 480,
              maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
              opacity: visible ? 1 : 0,
              transition: "opacity 1200ms ease 300ms",
            }}
            data-testid="ticker-container"
          >
            <div className={visible ? "ticker-scroll" : ""}>
              {doubled.map((line, i) => (
                <p
                  key={i}
                  className="text-right leading-none py-4 pr-2"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(0.85rem, 1.6vw, 1.05rem)",
                    color: i % 3 === 0
                      ? "rgba(250,214,165,0.65)"
                      : i % 3 === 1
                      ? "rgba(250,214,165,0.38)"
                      : "rgba(127,255,212,0.45)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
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
        <Constellation
          opacity={0.07}
          points={[[18,22],[32,14],[50,32],[68,16],[80,38],[72,62],[50,72],[28,58],[10,45]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[2,6],[1,7],[3,5]]}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#7FFFD4]/[0.06] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-[#FAD6A5]/[0.025] to-transparent pointer-events-none" />

        <div className="relative max-w-6xl mx-auto z-10">
          <h1
            className="text-[#FAD6A5] text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="heading-hero"
          >
            Smarter Tools. Stronger Business.<br />
            <span className="text-[#7FFFD4]"><span className="lightning-hover">People</span> Creating the Future.</span>
          </h1>

          <p className="text-[#FAD6A5]/60 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10" data-testid="text-hero-sub">
            While you change the world, we handle the tech. Enki Solutions helps companies use AI to win more work, provide elite service, and experience faster growth. We provide the tech so you can focus on building a better future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="cta-hero">
            <Button
              asChild
              size="lg"
              className="bg-[#7FFFD4] text-[#111111] font-semibold px-8 rounded-md btn-glow"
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
              className="border-white/20 text-[#FAD6A5] bg-transparent font-semibold px-8 rounded-md btn-outline-glow"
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
      <PainSection />

      {/* ─── Cinematic Bridge ─────────────────────────────── */}
      <CinematicBridge />

      {/* ─── About / Philosophy ───────────────────────────── */}
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-about">
        <Constellation
          opacity={0.07}
          points={[[75,12],[88,28],[82,48],[92,62],[78,78],[65,58],[70,35]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[1,6],[2,5]]}
        />
        <div className="absolute right-0 top-1/3 w-[500px] h-[600px] bg-[#7FFFD4]/[0.03] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-[#0d0d0d]/60 rounded-full blur-[100px] pointer-events-none" />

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
        <Constellation
          opacity={0.08}
          points={[[12,72],[25,58],[38,78],[50,50],[62,68],[78,55],[90,72],[70,85],[40,88]]}
          connections={[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,2],[4,7],[3,5]]}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#7FFFD4]/[0.035] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#FAD6A5]/[0.02] rounded-full blur-[120px] pointer-events-none" />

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
                className="border-white/20 text-[#FAD6A5] bg-transparent font-semibold px-8 rounded-md btn-outline-glow"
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
        <Constellation
          opacity={0.06}
          points={[[5,20],[12,50],[8,80],[20,35],[22,70]]}
          connections={[[0,1],[1,2],[0,3],[3,1],[1,4],[4,2]]}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#7FFFD4]/[0.025] via-transparent to-[#FAD6A5]/[0.015] pointer-events-none" />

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
                  className="bg-[#7FFFD4] text-[#111111] font-semibold px-7 flex-shrink-0 rounded-md btn-glow"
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
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-social-proof">
        <Constellation
          opacity={0.08}
          points={[[72,10],[84,22],[90,8],[78,32],[92,38],[86,52],[74,46]]}
          connections={[[0,1],[1,2],[0,2],[1,3],[3,4],[4,5],[5,6],[6,3],[1,6]]}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#FAD6A5]/[0.025] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[#0d0d0d]/50 rounded-full blur-[100px] pointer-events-none" />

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
        <Constellation
          opacity={0.07}
          points={[[88,15],[94,30],[86,48],[92,62],[84,78],[78,60],[82,35]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1],[2,6],[3,5]]}
        />
        <div className="absolute left-0 top-1/3 w-[400px] h-[500px] bg-[#7FFFD4]/[0.02] rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute right-0 bottom-1/4 w-[350px] h-[350px] bg-[#FAD6A5]/[0.02] rounded-full blur-[120px] pointer-events-none" />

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
      <section className="relative py-28 px-6 dot-grid overflow-hidden" data-testid="section-final-cta">
        <Constellation
          opacity={0.09}
          points={[[20,25],[38,14],[58,22],[76,16],[88,38],[80,62],[60,76],[38,70],[18,55],[10,38]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],[2,6],[1,7],[4,7]]}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-[#7FFFD4]/[0.06] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-[300px] h-[300px] bg-[#FAD6A5]/[0.015] rounded-full blur-[100px] pointer-events-none" />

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
              className="bg-[#7FFFD4] text-[#111111] font-semibold px-10 rounded-md text-base btn-glow"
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
