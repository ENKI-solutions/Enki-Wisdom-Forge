import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BarChart3, Phone, Globe, Settings, CheckCircle, Zap } from "lucide-react";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Constellation from "@/components/constellation";
import { useInView } from "@/hooks/use-in-view";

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
    id: "marketing",
    icon: <BarChart3 size={28} className="text-[#7FFFD4]" />,
    tag: "Most popular",
    title: "Ads & Social Media Marketing/Automation",
    headline: "Always advertising. Always picking up new clients.",
    description: "Word of mouth is great, but isn't always reliable. Whether the phone gets quiet or you are too busy working, Digital marketing provides a backup to always find you more clients. Especially when you are busy.",
    body: null,
    stat: {
      rank: "#2",
      label: "Highest ROI-generating marketing channel in the world",
      note: "#1 is Websites/SEO — which we can also help you with.",
      source: "HubSpot 2026 State of Marketing Report · 1,500+ marketers surveyed",
    },
    outcomes: [
      "Ad campaigns targeted to your local area and trade",
      "Automated content calendar and social posting",
      "Landing pages designed to convert leads",
      "Lead tracking so you know where customers come from",
      "Retargeting to bring warm leads back",
    ],
  },
  {
    id: "crm",
    icon: <Users size={28} className="text-[#7FFFD4]" />,
    tag: null,
    title: "CRM Setup & Automation",
    headline: "Never lose another lead.",
    description: "Most trades businesses track jobs through their phone, a calendar reminder, on paper, or a spreadsheet. But through each of these methods, leads still fall through the cracks. Follow-ups are too late or don't happen at all. Good businesses lose because the good work falls through.",
    body: "We build and automate your entire customer relationship management (CRM) systems: setting up pipelines, automating follow-up sequences, organizing your contacts, and making sure that every lead gets the attention it deserves. Whether it's a text, email, phone call, or website click, our systems will work for you even when you're unavailable.",
    stat: null,
    outcomes: [
      "Automated follow-up that never forgets",
      "Clear visibility into every active lead",
      "Pipelines built around how you actually sell",
      "Reminders, tasks, and nurture sequences set up for you",
      "Reports that show you what's working",
    ],
  },
  {
    id: "voice",
    icon: <Phone size={28} className="text-[#7FFFD4]" />,
    tag: null,
    title: "AI Voice Agents",
    headline: "Answer every call",
    description: "Missed calls cost money. We provide voice agents who never sleep and provide the best customer experience.",
    body: "AI voice agents handle incoming calls, qualify leads, schedule appointments, answer common questions, and follow up with customers automatically. Our agents are friendly and natural, and they respond immediately.",
    stat: null,
    outcomes: [
      "24/7 call handling for your business",
      "Lead qualification and intake",
      "Automated scheduling and callback setup",
      "After-hours coverage with zero overhead",
      "Custom scripts built around your services",
    ],
  },
  {
    id: "websites",
    icon: <Globe size={28} className="text-[#7FFFD4]" />,
    tag: null,
    title: "Website Builds",
    headline: "Your business deserves a home online.",
    description: "Your website is often the first thing a potential customer sees. It needs to load fast, look professional, and convince someone in under ten seconds that you're the right call to make. Most trades websites fail this test — and it costs real business.",
    body: "We build clean, fast, conversion-focused websites that work on every device. No bloated templates, no DIY page builders, no generic design. We handle everything: copywriting, design, development, and launch. (The site you're looking at right now? This is the kind of work we do.)",
    stat: null,
    outcomes: [
      "Professional design that reflects your trade",
      "Fast-loading on mobile and desktop",
      "Clear calls to action that drive inquiries",
      "SEO basics built in from the start",
      "Contact forms, booking links, and review integration",
    ],
  },
  {
    id: "consulting",
    icon: <Settings size={28} className="text-[#7FFFD4]" />,
    tag: null,
    title: "General AI Consulting & Automations",
    headline: "Find the hours you didn't know you were losing.",
    description: "Not every problem needs a big system. Sometimes it's one repetitive task that eats two hours a day. Sometimes it's a reporting process that could run itself. Sometimes you just need someone to look at how your business runs and say: here's what AI can fix.",
    body: "We dig into your operations, identify the highest-value opportunities for automation, and build targeted solutions using tools like n8n, Go High Level, Replit, and more. No bloated consulting decks. Just practical improvements that save time and reduce cost.",
    stat: null,
    outcomes: [
      "Process audit to find automation opportunities",
      "Custom automations for your specific workflows",
      "Integration between your existing tools",
      "Training your team to use new systems confidently",
      "Ongoing support as your needs evolve",
    ],
  },
];

const serviceGradients = [
  { right: 0, top: "20%", width: 600, height: 550, background: "rgba(250,214,165,0.08)" },
  { left: 0, bottom: "20%", width: 600, height: 550, background: "rgba(250,214,165,0.08)" },
  { right: 0, bottom: "25%", width: 600, height: 500, background: "rgba(250,214,165,0.07)" },
  { left: 0, top: "25%", width: 600, height: 550, background: "rgba(250,214,165,0.08)" },
  { right: 0, top: "30%", width: 550, height: 500, background: "rgba(250,214,165,0.07)" },
];

export default function Services() {
  const { ref: heroGradRef, inView: heroGradIn } = useInView();
  const { ref: toolsGradRef, inView: toolsGradIn } = useInView();
  const { ref: ctaGradRef, inView: ctaGradIn } = useInView();

  return (
    <div className="min-h-screen bg-[#111111]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav />

      {/* Hero */}
      <section ref={heroGradRef} className="relative pt-40 pb-20 px-6 text-center dot-grid" data-testid="section-services-hero">
        <Constellation
          opacity={0.07}
          points={[[15,18],[38,8],[60,22],[82,10],[90,38],[84,65],[62,80],[36,72],[10,52],[50,44]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[2,9],[9,6],[1,9],[3,5],[7,9]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: heroGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAD6A5]/[0.07] via-transparent to-[#7FFFD4]/[0.03] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[#FAD6A5]/[0.10] rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FAD6A5]/[0.06] rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#FAD6A5]/[0.04] rounded-full blur-[100px] pointer-events-none" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h1
            className="text-[#FAD6A5] text-5xl sm:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="heading-services-hero"
          >
            <span className="text-[#7FFFD4] block mb-2">Our Services</span>
            <span>We help you <span className="win-glow">Win</span> with ai.</span>
          </h1>
          <p className="text-[#FAD6A5]/60 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Our services deliver the clearest and fastest ROI for growing businesses.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-1.5 bg-[#7FFFD4]/[0.04] border border-[#7FFFD4]/[0.15] rounded-full text-[#7FFFD4]/60 text-xs font-medium hover:text-[#7FFFD4] hover:border-[#7FFFD4]/40 transition-colors"
                data-testid={`link-jump-${s.id}`}
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      {services.slice(0, 3).map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className="relative py-24 px-6 overflow-hidden dot-grid"
          data-testid={`section-service-${service.id}`}
        >
          {i === 0 && <Constellation opacity={0.07} points={[[80,15],[90,30],[85,50],[92,65],[78,75]]} connections={[[0,1],[1,2],[2,3],[3,4],[1,3],[0,2]]} />}
          {i === 1 && <Constellation opacity={0.07} points={[[8,20],[5,40],[12,60],[6,78],[18,50],[15,30]]} connections={[[0,1],[1,2],[2,3],[1,4],[4,5],[0,5],[4,2]]} />}
          {i === 2 && <Constellation opacity={0.07} points={[[82,12],[92,28],[88,48],[96,62],[84,72],[76,55]]} connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,2],[0,2]]} />}
          {i === 3 && <Constellation opacity={0.07} points={[[6,15],[10,35],[4,55],[12,72],[20,42],[16,22]]} connections={[[0,1],[1,2],[2,3],[2,4],[4,5],[0,5],[1,4]]} />}
          {i === 4 && <Constellation opacity={0.07} points={[[85,20],[94,38],[90,58],[82,74],[76,48],[80,30]]} connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,4]]} />}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              ...serviceGradients[i],
              filter: "blur(140px)",
              position: "absolute",
            }}
          />

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
              <RevealSection>
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-[#7FFFD4]/10 rounded-md flex items-center justify-center">
                      {service.icon}
                    </div>
                    {service.tag && (
                      <span className="px-3 py-1 bg-[#7FFFD4]/10 border border-[#7FFFD4]/20 rounded-full text-[#7FFFD4] text-xs font-semibold">
                        {service.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[#7FFFD4] text-xs font-semibold uppercase tracking-widest mb-3">{service.title}</p>
                  <h2
                    className="text-[#FAD6A5] text-3xl sm:text-4xl font-bold mb-5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    data-testid={`heading-service-${service.id}`}
                  >
                    {service.headline}
                  </h2>
                  <p className="text-[#FAD6A5]/70 text-base leading-relaxed mb-5">
                    {service.description}
                  </p>
                  {service.stat ? (
                    <div className="flex items-center gap-4 p-5 bg-white/[0.025] border border-white/[0.07] rounded-xl" data-testid={`stat-block-${service.id}`}>
                      <div className="flex-shrink-0 text-center min-w-[60px]">
                        <div className="text-[#7FFFD4] text-4xl font-bold leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{service.stat.rank}</div>
                        <div className="text-[#7FFFD4]/40 text-[9px] uppercase tracking-widest mt-1.5">for ROI</div>
                      </div>
                      <div className="w-px self-stretch bg-white/[0.08]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[#FAD6A5]/80 text-sm leading-snug mb-1.5">{service.stat.label}</p>
                        <p className="text-[#7FFFD4]/55 text-xs">{service.stat.source}</p>
                        <p className="text-[#FAD6A5]/30 text-[10px] leading-relaxed mt-3">{service.stat.note}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[#FAD6A5]/60 text-sm leading-relaxed">
                      {service.body}
                    </p>
                  )}
                </div>
              </RevealSection>

              <RevealSection delay={100} className={i % 2 === 1 ? "lg:order-first" : ""}>
                <div className="p-7 bg-white/[0.025] border border-white/[0.07] rounded-md">
                  <p className="text-[#FAD6A5]/40 text-xs font-semibold uppercase tracking-widest mb-5">What you get</p>
                  <ul className="space-y-4">
                    {service.outcomes.map((outcome, j) => (
                      <li key={j} className="flex items-start gap-3" data-testid={`outcome-${service.id}-${j}`}>
                        <CheckCircle size={15} className="text-[#7FFFD4] flex-shrink-0 mt-0.5" />
                        <span className="text-[#FAD6A5]/65 text-sm leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-white/[0.06]">
                    <Button
                      asChild
                      className="w-full bg-[#7FFFD4] text-[#111111] font-semibold rounded-md btn-glow"
                      data-testid={`button-service-cta-${service.id}`}
                    >
                      <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                        Talk About This Service <ArrowRight size={14} className="ml-2" />
                      </a>
                    </Button>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>
      ))}

      {/* Websites — Editorial */}
      <section id="websites" className="relative py-28 px-6" style={{ background: '#FDF6EC' }} data-testid="section-service-websites">
        <div className="max-w-4xl mx-auto">
          <RevealSection>
            <p className="text-[#111111]/35 text-xs font-semibold uppercase tracking-widest mb-5">Website Builds</p>
            <h2
              className="text-[#111111] text-5xl sm:text-6xl font-bold leading-[1.1] mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-service-websites"
            >
              Your business deserves<br />a home online.
            </h2>
            <p className="text-[#111111]/50 text-lg max-w-lg leading-relaxed mb-16">
              Ten seconds. That's what you get to make an impression. We make sure they count.
            </p>
          </RevealSection>

          <RevealSection delay={100}>
            <div className="mb-16 max-w-3xl" style={{ boxShadow: '0 24px 80px rgba(26,18,8,0.12)' }}>
              <div className="rounded-t-xl bg-[#1a1208] px-5 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/[0.06]" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-white/[0.07] rounded px-3 py-1 text-white/20 text-xs flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4]/50 flex-shrink-0" />
                    yourcompany.com
                  </div>
                </div>
              </div>
              <div className="rounded-b-xl bg-[#111111] p-8 sm:p-10">
                <div className="w-20 h-1 bg-[#FAD6A5]/15 rounded-full mb-5" />
                <div className="w-64 h-6 bg-[#FAD6A5]/20 rounded mb-2" />
                <div className="w-44 h-6 bg-[#7FFFD4]/18 rounded mb-8" />
                <div className="space-y-2 mb-8">
                  <div className="w-52 h-1.5 bg-[#FAD6A5]/[0.07] rounded-full" />
                  <div className="w-44 h-1.5 bg-[#FAD6A5]/[0.07] rounded-full" />
                  <div className="w-48 h-1.5 bg-[#FAD6A5]/[0.07] rounded-full" />
                </div>
                <div className="w-28 h-7 bg-[#7FFFD4]/35 rounded" />
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={160}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-[#111111]/10 pt-10 mb-14">
              {[
                "Loads fast on every device.",
                "Turns visitors into calls and inquiries.",
                "SEO foundations built in from day one.",
              ].map((item, j) => (
                <p key={j} className="text-[#111111]/55 text-sm leading-relaxed" data-testid={`outcome-websites-${j}`}>{item}</p>
              ))}
            </div>
          </RevealSection>

          <RevealSection delay={200}>
            <a
              href="https://calendly.com/enkisolutions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1a1208] text-[#FDF6EC] font-semibold px-7 py-3 rounded-md text-sm hover:bg-[#2a1f0e] transition-colors"
              data-testid="button-service-cta-websites"
            >
              Let&apos;s Build Yours <ArrowRight size={14} />
            </a>
          </RevealSection>
        </div>
      </section>

      {/* Consulting — Diagnostic */}
      <section id="consulting" className="relative py-28 px-6 bg-[#111111] overflow-hidden" data-testid="section-service-consulting">
        <div className="absolute inset-0 flex items-center justify-end pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <span style={{ fontSize: 'clamp(110px, 20vw, 280px)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, letterSpacing: '-0.04em', color: 'rgba(250,214,165,0.035)', lineHeight: 1, paddingRight: '2rem' }}>AUDIT</span>
        </div>
        <Constellation opacity={0.05} points={[[6,18],[10,42],[5,66],[14,84],[20,58],[15,30]]} connections={[[0,1],[1,2],[2,3],[1,4],[4,5],[0,5],[2,4]]} />
        <div className="max-w-4xl mx-auto relative z-10">
          <RevealSection>
            <div className="mb-16">
              <p className="text-[#7FFFD4] text-xs font-semibold uppercase tracking-widest mb-4">General AI Consulting & Automations</p>
              <h2
                className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="heading-service-consulting"
              >
                Find the hours you<br className="hidden sm:block" /> didn&apos;t know you were losing.
              </h2>
            </div>
          </RevealSection>

          <div className="mb-20 border-t border-white/[0.07]">
            {[
              {
                problem: "Hours disappear into manual tasks that repeat every single day.",
                fix: "Automated workflows that run without you.",
              },
              {
                problem: "Your tools are all separate — nothing flows between them.",
                fix: "Custom integrations that connect what you already use.",
              },
              {
                problem: "You're guessing which work is actually worth your time.",
                fix: "Reporting that shows you the truth, fast.",
              },
            ].map((pair, i) => (
              <RevealSection key={i} delay={i * 80}>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 border-b border-white/[0.07] py-8 gap-6"
                  data-testid={`outcome-consulting-${i}`}
                >
                  <div className="sm:pr-10 sm:border-r border-white/[0.07]">
                    <p className="text-[#FAD6A5]/30 text-sm sm:text-base leading-relaxed">{pair.problem}</p>
                  </div>
                  <div className="sm:pl-10">
                    <p className="text-[#7FFFD4]/75 text-sm sm:text-base leading-relaxed font-medium">{pair.fix}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={260}>
            <div
              className="flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/[0.08] rounded-xl p-8 bg-white/[0.02]"
              data-testid="banner-consulting-cta"
            >
              <div>
                <p className="text-[#FAD6A5] font-semibold text-xl mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Ready to find your leaks?</p>
                <p className="text-[#FAD6A5]/35 text-sm">One call. Honest assessment. No pitch.</p>
              </div>
              <a
                href="https://calendly.com/enkisolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#7FFFD4] text-[#111111] font-semibold px-7 py-3 rounded-md text-sm btn-glow flex-shrink-0 whitespace-nowrap"
                data-testid="button-service-cta-consulting"
              >
                Book the Audit Call <ArrowRight size={14} />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Consulting Tools Section */}
      <section ref={toolsGradRef} className="relative py-20 px-6 dot-grid" data-testid="section-tools">
        <Constellation
          opacity={0.06}
          points={[[5,30],[12,58],[6,82],[88,22],[95,50],[90,78]]}
          connections={[[0,1],[1,2],[3,4],[4,5],[0,2],[3,5]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: toolsGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FAD6A5]/[0.08] rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#FAD6A5]/[0.05] rounded-full blur-[100px] pointer-events-none" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <RevealSection>
            <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-4">Tools We Use</p>
            <h2
              className="text-[#FAD6A5] text-3xl font-bold mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-tools"
            >
              The right tool for the right job.
            </h2>
            <p className="text-[#FAD6A5]/55 text-base leading-relaxed mb-10 max-w-xl mx-auto">
              We're not wedded to any single platform. We choose based on what actually fits your business.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Go High Level", "n8n", "Replit", "OpenAI", "Make.com", "Zapier", "Twilio", "Google Ads", "Meta Ads"].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-md text-[#FAD6A5]/50 text-sm font-medium"
                  data-testid={`tool-badge-${tool.toLowerCase().replace(/ /g, '-')}`}
                >
                  {tool}
                </span>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaGradRef} className="relative py-24 px-6 dot-grid" data-testid="section-services-cta">
        <Constellation
          opacity={0.08}
          points={[[15,20],[30,12],[50,18],[70,12],[85,22],[90,50],[80,75],[55,82],[30,75],[10,55]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],[2,7],[1,8]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: ctaGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#FAD6A5]/[0.09] rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FAD6A5]/[0.06] rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#FAD6A5]/[0.05] rounded-full blur-[100px] pointer-events-none" />
        </div>

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <RevealSection>
            <h2
              className="text-[#FAD6A5] text-4xl sm:text-5xl font-bold mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="heading-services-cta"
            >
              Not sure where to start?
            </h2>
            <p className="text-[#FAD6A5]/60 text-lg leading-relaxed mb-8">
              That's what the free call is for. We'll listen, ask the right questions, and tell you honestly which service would have the most impact on your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#7FFFD4] text-[#111111] font-semibold px-8 rounded-md btn-glow"
                data-testid="button-services-book-call"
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
                data-testid="button-services-contact"
              >
                <Link href="/contact">Send a Message</Link>
              </Button>
            </div>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
