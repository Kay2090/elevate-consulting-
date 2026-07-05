import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const deepDives = [
  {
    id: 'leadership-capability',
    title: 'Leadership & Direction',
    body: 'I partner with executive teams to create clarity, strengthen decision-making, and build the leadership capability that aligns people around what matters most. When leaders create purpose and strategic focus, organisations move with confidence.',
    deliverables: [
      'Executive team alignment programme',
      'Leadership capability assessment',
      'Strategic clarity & communication framework',
      'Decision-rights & accountability design',
    ],
    cta: 'Explore leadership programmes',
    image: '/service_leadership.jpg',
    imagePosition: 'left' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'team-performance',
    title: 'Teams & Vitality',
    body: 'I help teams build the trust, accountability and collaborative practices that enable sustained high performance. This is not about adding more process—it is about creating the conditions where people flourish and naturally deliver their best work.',
    deliverables: [
      'Team diagnostic & performance baseline',
      'Collaboration & accountability rituals',
      'Team cohesion & trust-building programme',
      'Cultural vitality assessment & roadmap',
    ],
    cta: 'Explore team programmes',
    image: '/service_teams.jpg',
    imagePosition: 'right' as const,
    accent: 'purple' as const,
  },
];

export default function ServiceDeepDives() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const items = itemRefs.current.filter(Boolean);
    if (!section || items.length === 0) return;

    const ctx = gsap.context(() => {
      items.forEach((item, index) => {
        const image = item?.querySelector('.deep-dive-image');
        const text = item?.querySelector('.deep-dive-text');
        const deliverables = item?.querySelectorAll('.deliverable-item');

        if (image) {
          gsap.fromTo(image, { y: -20 }, {
            y: 20, ease: 'none',
            scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          });
        }

        if (text) {
          gsap.fromTo(text, { x: index % 2 === 0 ? '-6vw' : '6vw', opacity: 0 }, {
            x: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 75%', end: 'top 50%', scrub: 0.5 },
          });
        }

        if (deliverables && deliverables.length > 0) {
          gsap.fromTo(deliverables, { y: 12, opacity: 0 }, {
            y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 65%', end: 'top 45%', scrub: 0.5 },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full" style={{ backgroundColor: '#030305' }}>
      {deepDives.map((dive, index) => (
        <div key={dive.id} ref={(el) => { itemRefs.current[index] = el; }}
          className={`flex flex-col ${dive.imagePosition === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} min-h-[600px] lg:min-h-[700px] relative`}
        >
          {/* Image Side */}
          <div className="relative w-full lg:w-[55%] h-[400px] lg:h-auto overflow-hidden">
            <div className="deep-dive-image absolute inset-0" style={{ willChange: 'transform' }}>
              <img src={dive.image} alt={dive.title} className="w-full h-full object-cover" style={{ objectPosition: 'center 25%' }} />
              {/* Cyan/purple overlay */}
              <div className="absolute inset-0" style={{
                background: dive.accent === 'cyan'
                  ? 'linear-gradient(135deg, rgba(0,240,255,0.06) 0%, transparent 60%)'
                  : 'linear-gradient(225deg, rgba(184,41,247,0.06) 0%, transparent 60%)'
              }} />
            </div>
            {/* Edge glow */}
            <div className={`absolute ${dive.imagePosition === 'right' ? 'left-0' : 'right-0'} top-0 bottom-0 w-20 pointer-events-none`}
              style={{
                background: dive.imagePosition === 'right'
                  ? 'linear-gradient(to right, #030305, transparent)'
                  : 'linear-gradient(to left, #030305, transparent)'
              }}
            />
          </div>

          {/* Text Side */}
          <div className="deep-dive-text w-full lg:w-[45%] flex items-center px-6 sm:px-10 lg:px-16 py-12 lg:py-16" style={{ willChange: 'transform, opacity' }}>
            <div className="max-w-[480px]">
              {/* Decorative label */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-6 h-px bg-gradient-to-r from-${dive.accent}/60 to-transparent`}
                  style={{ background: dive.accent === 'cyan' ? 'linear-gradient(to right, rgba(0,240,255,0.5), transparent)' : 'linear-gradient(to right, rgba(184,41,247,0.5), transparent)' }}
                />
                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase" style={{ color: dive.accent === 'cyan' ? 'rgba(0,240,255,0.5)' : 'rgba(184,41,247,0.5)' }}>
                  {dive.accent === 'cyan' ? 'Leadership' : 'Teams'}
                </span>
              </div>

              <h3 className="font-display font-black text-[clamp(22px,2.8vw,36px)] text-[#e8e8f0] tracking-[0.02em] mb-5"
                style={{ textShadow: dive.accent === 'cyan' ? '0 0 30px rgba(0,240,255,0.1)' : '0 0 30px rgba(184,41,247,0.1)' }}
              >
                {dive.title.toUpperCase()}
              </h3>

              <p className="text-[15px] text-[#6b6b80] leading-relaxed mb-8">{dive.body}</p>

              <ul className="space-y-3 mb-8">
                {dive.deliverables.map((item) => (
                  <li key={item} className="deliverable-item flex items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={dive.accent === 'cyan' ? '#00f0ff' : '#b829f7'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      style={{ filter: `drop-shadow(0 0 4px ${dive.accent === 'cyan' ? 'rgba(0,240,255,0.4)' : 'rgba(184,41,247,0.4)'})` }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-[14px] text-[#6b6b80]">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="pill-btn-outline">{dive.cta}</button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
