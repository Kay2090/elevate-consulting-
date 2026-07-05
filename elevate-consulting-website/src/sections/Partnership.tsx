import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Partnership() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;

    if (!section || !panel) return;

    const ctx = gsap.context(() => {
      gsap.set(panel, { x: '6vw', opacity: 0 });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Panel entrance (30-70%)
      scrollTl.fromTo(panel, { x: '6vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0.3);

      // Panel exit (70-100%)
      scrollTl.fromTo(panel, { x: 0, opacity: 1 }, { x: '6vw', opacity: 0, ease: 'power2.in' }, 0.78);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="partnership"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-30"
      style={{ backgroundColor: '#030305' }}
    >
      {/* Static background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/partnership_workshop.jpg"
          alt="Partnership workshop"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030305]/75 via-[#030305]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030305]/45 via-transparent to-[#030305]/75" />
      </div>

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-16 h-px bg-gradient-to-r from-cyan/40 to-transparent z-[3]" />
      <div className="absolute top-8 left-8 w-px h-16 bg-gradient-to-b from-cyan/40 to-transparent z-[3]" />

      {/* Glass panel right */}
      <div className="relative z-[4] flex items-center justify-end h-full px-6 sm:px-10 lg:px-[6vw]">
        <div
          ref={panelRef}
          className="glass-panel w-full max-w-[540px] lg:w-[44vw] p-8 lg:p-10"
          style={{ willChange: 'transform, opacity' }}
        >
          {/* Decorative top line */}
          <div className="absolute top-0 left-6 right-6 h-px">
            <div className="h-full bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-gradient-to-r from-cyan/60 to-transparent" />
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-cyan/50">Four Pillars</span>
          </div>

          <h2 className="font-display font-black text-[clamp(20px,2.4vw,32px)] text-[#e8e8f0] tracking-[0.02em] mb-4">
            WHAT I HELP ORGANISATIONS BUILD
          </h2>

          <p className="text-[14px] text-[#6b6b80] leading-relaxed mb-6">
            When people feel seen, trusted, challenged and connected to meaningful work, they naturally take greater ownership, collaborate more effectively and deliver better results.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              { title: 'Direction', desc: 'Leaders who create clarity, purpose and strategic focus.', gradient: 'from-cyan to-cyan/60' },
              { title: 'Alignment', desc: 'Teams connected around shared goals, clear accountability and effective collaboration.', gradient: 'from-cyan/80 to-purple/80' },
              { title: 'Execution', desc: 'High-performing teams that consistently deliver meaningful outcomes.', gradient: 'from-purple/80 to-purple' },
              { title: 'Vitality', desc: 'Healthy cultures where people remain engaged, resilient and motivated.', gradient: 'from-purple to-pink-neon/80' },
            ].map((pillar) => (
              <div key={pillar.title} className="group relative bg-[#0a0a12]/80 rounded-xl p-4 border border-white/[0.04] hover:border-cyan/20 transition-all duration-300">
                <div className={`absolute top-0 left-4 right-4 h-px bg-gradient-to-r ${pillar.gradient} opacity-40`} />
                <h4 className="font-display font-bold text-[13px] tracking-[0.06em] uppercase mb-1.5 text-gradient">{pillar.title}</h4>
                <p className="text-[12px] text-[#6b6b80] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <button
            className="pill-btn w-full sm:w-auto"
            onClick={() => {
              const el = document.getElementById('services');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore the work
          </button>
        </div>
      </div>
    </section>
  );
}
