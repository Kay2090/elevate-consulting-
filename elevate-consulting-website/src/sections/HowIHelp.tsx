import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const areas = [
  {
    title: 'Strategy Execution',
    body: 'Turning strategic intent into measurable business outcomes through clarity, alignment and focused execution.',
  },
  {
    title: 'Executive & Leadership Development',
    body: 'Helping leaders create environments where people feel seen, trusted, challenged and empowered to do their best work.',
  },
  {
    title: 'High Performing Teams',
    body: 'Building cohesive, accountable teams that thrive under pressure and consistently deliver.',
  },
  {
    title: 'Organisational Design',
    body: 'Creating structures, operating models and ways of working that enable people and strategy to succeed together.',
  },
];

export default function HowIHelp() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !heading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(heading.children, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: heading, start: 'top 80%', end: 'top 55%', scrub: 0.5 },
      });
      cards.forEach((card, i) => {
        gsap.fromTo(card, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 85%', end: 'top 60%', scrub: 0.5 },
          delay: i * 0.1,
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="approach" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#0C0B0A' }}>
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={headingRef} className="mb-10">
          <span className="section-label block mb-4">How I Help</span>
          <h2 className="font-display font-bold text-[clamp(22px,2.6vw,32px)] text-cream leading-[1.2] max-w-[640px] mb-4">
            I help organisations create environments where people and performance thrive together.
          </h2>
          <p className="text-[14px] text-warmgrey leading-relaxed max-w-[520px]">
            Through executive facilitation, organisational design, leadership development and strategy execution, I partner with organisations to build the human potential required for sustainable business performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {areas.map((a, i) => (
            <div key={a.title} ref={(el) => { cardsRef.current[i] = el; }} className="editorial-card">
              <span className="text-[11px] font-semibold text-dim tracking-[0.1em] uppercase block mb-3">0{i + 1}</span>
              <h3 className="font-display font-bold text-[17px] text-cream mb-3">{a.title}</h3>
              <p className="text-[14px] text-warmgrey leading-relaxed">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
