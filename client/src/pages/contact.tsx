import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Mail, Clock } from "lucide-react";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Constellation from "@/components/constellation";
import { useInView } from "@/hooks/use-in-view";

const budgetOptions = [
  "Not sure yet",
  "Under $500/month",
  "$500 – $1,500/month",
  "$1,500 – $3,000/month",
  "$3,000+/month",
  "One-time project",
];

const industryOptions = [
  "Construction / General Contracting",
  "Plumbing",
  "Electrical",
  "HVAC",
  "Roofing",
  "Landscaping / Lawn Care",
  "Concrete / Cement",
  "Painting",
  "Cleaning Services",
  "Other Trades",
  "Retail / E-commerce",
  "Professional Services",
  "Other",
];

const INPUT = "w-full bg-[#F5ECD7] border border-[#1a1208]/20 rounded-md px-4 py-3 text-[#1a1208] text-sm placeholder-[#1a1208]/30 focus:outline-none focus:border-[#1a1208]/60 focus:ring-1 focus:ring-[#1a1208]/15 transition-colors";
const LABEL = "block text-[#1a1208]/50 text-xs font-semibold uppercase tracking-widest mb-2";

export default function Contact() {
  const { ref: contactHeroGradRef, inView: contactHeroGradIn } = useInView();
  const { ref: contactMainGradRef, inView: contactMainGradIn } = useInView();
  const [form, setForm] = useState({
    name: "",
    company: "",
    industry: "",
    help: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("https://formspree.io/f/enkisolutions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok || res.status === 200 || res.status === 302) {
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0d0a]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav />

      {/* Hero */}
      <section ref={contactHeroGradRef} className="relative pt-40 pb-16 px-6 text-center dot-grid" data-testid="section-contact-hero">
        <Constellation
          opacity={0.07}
          points={[[8,15],[15,38],[6,60],[14,80],[82,20],[90,45],[84,68],[78,88]]}
          connections={[[0,1],[1,2],[2,3],[0,2],[4,5],[5,6],[6,7],[4,6]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: contactHeroGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-[#FAD6A5]/[0.05] rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#FAD6A5]/[0.03] rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-2xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/[0.05] border border-white/[0.1] rounded-full px-4 py-1.5 mb-8" data-testid="badge-founding-clients">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FAD6A5] inline-block animate-pulse" />
            <span className="text-[#FAD6A5]/60 text-xs font-medium tracking-wide">Now accepting founding clients</span>
          </div>
          <p className="text-[#FAD6A5]/50 text-sm font-semibold uppercase tracking-widest mb-5">Get in Touch</p>
          <h1
            className="text-[#FAD6A5] text-5xl sm:text-6xl font-bold leading-tight mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="heading-contact"
          >
            Let&apos;s talk about your business.
          </h1>
          <p className="text-[#FAD6A5]/55 text-lg leading-relaxed">
            The first conversation is always free. No pitch, no pressure — just an honest look at where you are and whether we can help.
          </p>
        </div>
      </section>

      <section ref={contactMainGradRef} className="relative pb-28 px-6 dot-grid" data-testid="section-contact-main">
        <Constellation
          opacity={0.06}
          points={[[5,25],[10,50],[4,75],[88,18],[95,42],[90,65],[84,85]]}
          connections={[[0,1],[1,2],[3,4],[4,5],[5,6],[0,2],[4,6]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: contactMainGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#FAD6A5]/[0.02] rounded-full blur-[150px] pointer-events-none" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* Left: Sidebar panel */}
            <div className="lg:col-span-2">
              <div
                className="p-8 rounded-xl h-full"
                style={{ background: '#F5ECD7' }}
                data-testid="card-book-call"
              >
                <div className="w-10 h-10 bg-[#1a1208]/10 rounded-md flex items-center justify-center mb-6">
                  <Calendar size={20} className="text-[#1a1208]/60" />
                </div>
                <h3
                  className="text-[#1a1208] text-xl font-bold mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Book a Free Call
                </h3>
                <p className="text-[#1a1208]/55 text-sm leading-relaxed mb-6">
                  Prefer to talk directly? Schedule a free 30-minute discovery call and we&apos;ll dig into your business together.
                </p>
                <Button
                  asChild
                  className="w-full bg-[#1a1208] text-[#F5ECD7] font-semibold rounded-md hover:bg-[#2a1f0e] transition-colors mb-8"
                  data-testid="button-book-call-calendly"
                >
                  <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer">
                    Schedule on Calendly <ArrowRight size={14} className="ml-2" />
                  </a>
                </Button>

                <div className="border-t border-[#1a1208]/10 pt-7 space-y-6">
                  <div data-testid="card-email">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail size={13} className="text-[#1a1208]/40" />
                      <p className="text-[#1a1208]/40 text-xs font-semibold uppercase tracking-widest">Email</p>
                    </div>
                    <a
                      href="mailto:benjamin.rytting@enkisolutions.net"
                      className="text-[#1a1208]/80 text-sm hover:text-[#1a1208] transition-colors"
                      data-testid="link-contact-email"
                    >
                      benjamin.rytting@enkisolutions.net
                    </a>
                  </div>

                  <div data-testid="card-response-time">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={13} className="text-[#1a1208]/40" />
                      <p className="text-[#1a1208]/40 text-xs font-semibold uppercase tracking-widest">Response Time</p>
                    </div>
                    <p className="text-[#1a1208]/80 text-sm">Within 24–48 hours</p>
                    <p className="text-[#1a1208]/35 text-xs mt-0.5">Usually much faster.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form panel */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div
                  className="h-full flex items-center justify-center p-12 rounded-xl"
                  style={{ background: '#F5ECD7' }}
                  data-testid="contact-success"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 bg-[#1a1208]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#1a1208" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3
                      className="text-[#1a1208] text-2xl font-bold mb-3"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Message received.
                    </h3>
                    <p className="text-[#1a1208]/55 text-sm leading-relaxed max-w-sm mx-auto">
                      Thank you for reaching out. We&apos;ll get back to you within 24–48 hours. In the meantime, feel free to book a call directly on Calendly.
                    </p>
                    <a
                      href="https://calendly.com/enkisolutions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-6 text-[#1a1208]/60 text-sm font-medium hover:text-[#1a1208] transition-colors"
                    >
                      Book a call while you wait →
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 rounded-xl space-y-6"
                  style={{ background: '#F5ECD7' }}
                  data-testid="form-contact"
                >
                  <div>
                    <p className="text-[#1a1208] text-lg font-semibold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Tell us about yourself
                    </p>
                    <p className="text-[#1a1208]/35 text-xs">Fields marked * are required.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={LABEL} htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={INPUT}
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div>
                      <label className={LABEL} htmlFor="company">Company Name *</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        required
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Smith Plumbing LLC"
                        className={INPUT}
                        data-testid="input-contact-company"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL} htmlFor="industry">Industry *</label>
                    <div className="relative">
                      <select
                        id="industry"
                        name="industry"
                        required
                        value={form.industry}
                        onChange={handleChange}
                        className={INPUT + " appearance-none pr-10"}
                        style={{ colorScheme: "light" }}
                        data-testid="select-contact-industry"
                      >
                        <option value="" disabled style={{ background: "#F5ECD7", color: "#1a1208" }}>Select your industry</option>
                        {industryOptions.map((opt) => (
                          <option key={opt} value={opt} style={{ background: "#F5ECD7", color: "#1a1208" }}>{opt}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                          <path d="M1 1l5 5 5-5" stroke="#1a1208" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={LABEL} htmlFor="help">What do you need help with? *</label>
                    <textarea
                      id="help"
                      name="help"
                      required
                      value={form.help}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us a bit about your business and what's not working, or what you're trying to accomplish."
                      className={INPUT + " resize-none leading-relaxed"}
                      data-testid="textarea-contact-help"
                    />
                  </div>

                  <div>
                    <label className={LABEL} htmlFor="budget">Monthly Budget Range</label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className={INPUT + " appearance-none pr-10"}
                        style={{ colorScheme: "light" }}
                        data-testid="select-contact-budget"
                      >
                        <option value="" style={{ background: "#F5ECD7", color: "#1a1208" }}>Prefer not to say / Not sure</option>
                        {budgetOptions.map((opt) => (
                          <option key={opt} value={opt} style={{ background: "#F5ECD7", color: "#1a1208" }}>{opt}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                          <path d="M1 1l5 5 5-5" stroke="#1a1208" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-[#1a1208]/30 text-xs mt-2">This helps us suggest the right services — no commitment implied.</p>
                  </div>

                  {error && (
                    <p className="text-red-600 text-sm" data-testid="contact-error">{error}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#7FFFD4] text-[#111111] font-bold py-3 rounded-md text-sm btn-glow"
                    data-testid="button-contact-submit"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                  <p className="text-[#1a1208]/30 text-xs text-center">
                    Or skip the form and{" "}
                    <a href="https://calendly.com/enkisolutions" target="_blank" rel="noopener noreferrer" className="text-[#1a1208]/60 hover:text-[#1a1208] underline transition-colors">
                      book a call directly
                    </a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
