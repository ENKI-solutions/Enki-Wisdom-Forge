import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Constellation from "@/components/constellation";
import { useInView } from "@/hooks/use-in-view";

const upcomingTopics = [
  "Why most trades businesses are losing leads without knowing it",
  "CRM in plain English: what it is, why it matters, what to do about it",
  "The AI voice agent guide for contractors",
  "5 things AI can automate in your business this week",
  "How to finally get your business online without wasting money",
];

export default function Blog() {
  const { ref: blogHeroGradRef, inView: blogHeroGradIn } = useInView();

  return (
    <div className="min-h-screen bg-[#111111]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav />

      <section ref={blogHeroGradRef} className="relative pt-40 pb-32 px-6 dot-grid" data-testid="section-blog-hero">
        <Constellation
          opacity={0.07}
          points={[[10,20],[18,42],[8,62],[20,78],[30,55],[25,32],[42,18],[38,48]]}
          connections={[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,5],[2,4],[0,6],[6,7],[7,4]]}
        />
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity: blogHeroGradIn ? 1 : 0, transition: 'opacity 0.7s ease' }}>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7FFFD4]/[0.04] rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#FAD6A5]/[0.02] rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="w-14 h-14 bg-[#7FFFD4]/10 rounded-md flex items-center justify-center mx-auto mb-8">
            <BookOpen size={24} className="text-[#7FFFD4]" />
          </div>
          <p className="text-[#7FFFD4] text-sm font-semibold uppercase tracking-widest mb-5">Blog</p>
          <h1
            className="text-[#FAD6A5] text-5xl sm:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="heading-blog"
          >
            Practical AI.<br />Plain language.
          </h1>
          <p className="text-[#FAD6A5]/60 text-lg leading-relaxed max-w-xl mx-auto mb-12">
            Insights, guides, and honest takes on how small businesses can use AI to grow — written for people who build things, not people who talk about building things.
          </p>

          <div className="inline-flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-full px-5 py-2.5 mb-12">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7FFFD4] animate-pulse inline-block" />
            <span className="text-[#FAD6A5]/50 text-sm">First post coming soon</span>
          </div>
        </div>

        {/* Upcoming topics */}
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-[#FAD6A5]/30 text-xs font-semibold uppercase tracking-widest text-center mb-6">Topics on the way</p>
          <div className="space-y-3">
            {upcomingTopics.map((topic, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 bg-white/[0.02] border border-white/[0.05] rounded-md"
                data-testid={`upcoming-topic-${i}`}
              >
                <span className="text-[#7FFFD4]/40 text-xs font-mono tabular-nums w-5 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[#FAD6A5]/40 text-sm leading-relaxed">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-lg mx-auto mt-16 text-center relative z-10">
          <p className="text-[#FAD6A5]/40 text-sm mb-6">
            Don't want to wait? Let's talk now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-[#7FFFD4] text-[#111111] font-semibold px-7 rounded-md btn-glow"
              data-testid="button-blog-book-call"
            >
              <a href="https://calendly.com/benjamin-rytting-enkisolutions/30min" target="_blank" rel="noopener noreferrer">
                Book a Free Call
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 text-[#FAD6A5] bg-transparent font-semibold px-7 rounded-md btn-outline-glow"
              data-testid="button-blog-contact"
            >
              <Link href="/contact">
                Send a Message <ArrowRight size={14} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
