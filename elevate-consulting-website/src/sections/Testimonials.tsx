import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    headline: 'Clarity in 6 weeks.',
    quote: 'We went from constant priority shifts to a clear operating model. Our leadership meetings are now decisions, not debates—and our people finally understand what matters.',
    author: 'VP Engineering, B2B SaaS',
    accent: 'cyan',
  },
  {
    headline: 'Leaders who flourish.',
    quote: 'The coaching did not just improve performance. It helped our leads find their voice, handle ambiguity with confidence, and create environments where their own teams thrive.',
    author: 'CTO, Healthtech Platform',
    accent: 'purple',
  },
  {
    headline: 'Stronger without the burnout.',
    quote: 'We improved delivery, reduced friction, and increased accountability—while our engagement scores went up for the first time in two years.',
    author: 'Chief People Officer, Fintech',
    accent: 'pink',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(heading, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: heading, start: 'top 80%', end: 'top 60%', scrub: 0.5 },
      });

      cards.forEach((card, i) => {
        gsap.fromTo(card, { y: 26, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 85%', end: 'top 60%', scrub: 0.5 },
          delay: i * 0.15,
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const accentColor = (accent: string) => {
    switch (accent) {
      case 'cyan': return '#00f0ff';
      case 'purple': return '#b829f7';
      case 'pink': return '#ff2d95';
      default: return '#00f0ff';
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full py-[8vh] lg:py-[10vh] overflow-hidden" style={{ backgroundColor: '#030305' }}>
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,41,247,0.02) 0%, transparent 60%)', filter: 'blur(40px)' }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={headingRef} className="text-center mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-purple/50" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-purple/50">Outcomes</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-purple/50" />
          </div>
          <h2 className="font-display font-black text-[clamp(28px,4vw,48px)] text-[#e8e8f0] tracking-[0.02em]" style={{ textShadow: '0 0 40px rgba(184,41,247,0.12)' }}>
            WHEN PEOPLE THRIVE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t, i) => (
            <div key={t.headline} ref={(el) => { cardsRef.current[i] = el; }} className="glass-card p-8 group">
              {/* Top accent line */}
              <div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${accentColor(t.accent)}40, transparent)` }}
              />
              <h3 className="font-display font-bold text-[18px] mb-4 tracking-[0.01em]"
                style={{ color: accentColor(t.accent), textShadow: `0 0 20px ${accentColor(t.accent)}30` }}
              >
                {t.headline}
              </h3>
              <p className="text-[14px] text-[#6b6b80] leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="text-[12px] text-[#3a3a50] font-medium">
                — {t.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
