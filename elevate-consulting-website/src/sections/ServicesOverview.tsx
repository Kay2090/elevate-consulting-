import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Direction',
    description: 'Leaders who create clarity, purpose and strategic focus—so people know what matters and why.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    glow: 'cyan',
  },
  {
    title: 'Alignment',
    description: 'Teams connected around shared goals, clear accountability and effective collaboration across boundaries.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b829f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    glow: 'purple',
  },
  {
    title: 'Execution',
    description: 'High-performing teams that consistently deliver meaningful outcomes—without adding more process.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    glow: 'cyan',
  },
  {
    title: 'Vitality',
    description: 'Healthy organisational cultures where people remain engaged, resilient and motivated over the long term.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff2d95" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    glow: 'pink',
  },
];

export default function ServicesOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(heading.children, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: heading, start: 'top 80%', end: 'top 55%', scrub: 0.5 },
      });

      cards.forEach((card, i) => {
        gsap.fromTo(card, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 85%', end: 'top 60%', scrub: 0.5 },
          delay: i * 0.12,
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const glowColor = (glow: string) => {
    switch (glow) {
      case 'cyan': return 'rgba(0, 240, 255, 0.1)';
      case 'purple': return 'rgba(184, 41, 247, 0.1)';
      case 'pink': return 'rgba(255, 45, 149, 0.1)';
      default: return 'rgba(0, 240, 255, 0.1)';
    }
  };

  const glowBorder = (glow: string) => {
    switch (glow) {
      case 'cyan': return 'rgba(0, 240, 255, 0.2)';
      case 'purple': return 'rgba(184, 41, 247, 0.2)';
      case 'pink': return 'rgba(255, 45, 149, 0.2)';
      default: return 'rgba(0, 240, 255, 0.2)';
    }
  };

  return (
    <section id="services" ref={sectionRef} className="relative w-full py-[8vh] lg:py-[10vh] overflow-hidden" style={{ backgroundColor: '#030305' }}>
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.02) 0%, transparent 60%)', filter: 'blur(40px)' }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={headingRef} className="text-center mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-cyan/50" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-cyan/50">Framework</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-cyan/50" />
          </div>
          <h2 className="font-display font-black text-[clamp(28px,4vw,48px)] text-[#e8e8f0] tracking-[0.02em] mb-4" style={{ textShadow: '0 0 40px rgba(0,240,255,0.15)' }}>
            THE FOUR PILLARS
          </h2>
          <p className="max-w-[640px] mx-auto text-[15px] text-[#6b6b80] leading-relaxed">
            Sustainable high performance is not achieved by asking more of people. It is achieved by enabling more within them.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div key={service.title} ref={(el) => { cardsRef.current[i] = el; }}
              className="glass-card p-7 group"
              style={{ '--card-glow': glowColor(service.glow) } as React.CSSProperties}
            >
              {/* Top glow line */}
              <div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${glowBorder(service.glow)}, transparent)` }}
              />
              <div className="mb-5 relative" style={{ filter: `drop-shadow(0 0 8px ${glowColor(service.glow)})` }}>
                {service.icon}
              </div>
              <h3 className="font-display font-bold text-[16px] text-[#e8e8f0] tracking-[0.04em] mb-3 uppercase" style={{ textShadow: `0 0 20px ${glowColor(service.glow)}` }}>
                {service.title}
              </h3>
              <p className="text-[13px] text-[#6b6b80] leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
