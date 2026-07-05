import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const outcomes = [
  { metric: '20 to 200+', label: 'Scaled high-performing product and technology teams across four continents' },
  { metric: '14 years', label: 'Leading large-scale transformation across retail, financial services, healthcare and energy' },
  { metric: '4 continents', label: 'Aligned cross-functional teams to deliver measurable outcomes at scale' },
  { metric: 'Sustainable delivery', label: 'Embedded cultures where strong performers thrive and consistently deliver' },
];

const orgs = [
  'Woolworths',
  'Accenture',
  'De Beers',
  'MTN',
  'Sasol',
  'Anglo American',
  'Momentum Health',
  'eThekwini Municipality',
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const orgsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const orgsEl = orgsRef.current;
    if (!section || !content || !orgsEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content.children, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: content, start: 'top 80%', end: 'top 50%', scrub: 0.5 },
      });
      gsap.fromTo(orgsEl, { y: 16, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.5, ease: 'power2.out',
        scrollTrigger: { trigger: orgsEl, start: 'top 85%', end: 'top 65%', scrub: 0.5 },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#141311' }}>
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
          <div ref={contentRef}>
            <span className="section-label block mb-4">About Me</span>
            <h2 className="font-display font-bold text-[clamp(24px,2.8vw,34px)] text-cream leading-[1.15] mb-2">
              Nokukhanya Duma
            </h2>
            <h3 className="font-display font-bold text-[clamp(18px,1.8vw,22px)] text-warmgrey leading-[1.2] mb-6">
              I create the conditions for people to thrive.
            </h3>
            <div className="space-y-5 text-[15px] text-warmgrey leading-[1.75]">
              <p>
                I have spent the past fourteen years helping organisations navigate complexity — leading large-scale transformation across retail, financial services, healthcare and energy, working with executive teams across South Africa, India, Europe and the United States.
              </p>
              <p>
                But titles have never defined my work. What has remained constant is my belief that people perform at their best when they feel seen, supported, challenged and trusted.
              </p>
              <p className="font-serif italic text-[17px] text-cream leading-[1.5]">
                To create environments where people thrive and organisations perform at their best.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[3/4] max-h-[480px] overflow-hidden">
              <img src="/approach_portrait.jpg" alt="About portrait" className="w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-3 -left-3 w-20 h-20 border border-amber/15" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {outcomes.map((o) => (
            <div key={o.label} className="editorial-card">
              <div className="stat-number mb-3">{o.metric}</div>
              <p className="text-[13px] text-warmgrey leading-relaxed">{o.label}</p>
            </div>
          ))}
        </div>

        <div ref={orgsRef} className="pt-10 border-t border-cream/[0.04]">
          <p className="text-[11px] font-semibold text-dim tracking-[0.15em] uppercase mb-6">Trusted by organisations including</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {orgs.map((org) => (
              <span key={org} className="text-[14px] text-warmgrey font-medium">{org}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
