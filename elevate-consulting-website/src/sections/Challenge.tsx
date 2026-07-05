import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const problems = [
  'Your strategy is clear. Your execution is not.',
  'Your leaders are exhausted. Your teams are disengaged.',
  'Your transformation is stalling. Your best people are considering leaving.',
];

export default function Challenge() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content.children, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: content, start: 'top 80%', end: 'top 50%', scrub: 0.5 },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="challenge" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#0C0B0A' }}>
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="section-label block mb-4">The Challenge</span>
            <h2 className="font-display font-bold text-[clamp(26px,3.2vw,40px)] text-cream leading-[1.15] mb-6">
              Technology is evolving faster than organisations.
            </h2>
            <p className="text-[15px] text-warmgrey leading-[1.75]">
              Most organisations aren't struggling because they lack strategy. They struggle because execution breaks down. AI is accelerating change, but it cannot solve these problems. Because these are fundamentally human challenges.
            </p>
          </div>

          <div className="flex items-center">
            <div className="space-y-0 w-full">
              {problems.map((p, i) => (
                <div key={p} className="flex items-start gap-4 py-5 border-b border-cream/[0.04]">
                  <span className="text-[11px] font-semibold text-dim tracking-[0.08em] mt-0.5 flex-shrink-0">0{i + 1}</span>
                  <span className="text-[15px] text-cream">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
