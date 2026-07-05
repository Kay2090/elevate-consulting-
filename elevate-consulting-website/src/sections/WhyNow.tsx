import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WhyNow() {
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
    <section ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#0C0B0A' }}>
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <span className="section-label block mb-4">Why This Matters Now</span>
            <h2 className="font-display font-bold text-[clamp(26px,3.2vw,40px)] text-cream leading-[1.15]">
              For decades organisations invested in process. Then technology.
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-[15px] text-warmgrey leading-[1.75] mb-6">
              Today, both are becoming increasingly automated. The organisations that will lead tomorrow will invest in what remains uniquely human.
            </p>
            <p className="font-serif italic text-[17px] text-cream leading-[1.5]">
              Leaders who can cultivate trust, judgment, adaptability, and purpose will create organisations that technology alone never could.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
