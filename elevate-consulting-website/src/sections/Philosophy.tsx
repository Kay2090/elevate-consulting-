import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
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
    <section id="philosophy" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#141311' }}>
      <div className="max-w-[720px] mx-auto px-6 sm:px-10 text-center">
        <div ref={contentRef}>
          <span className="section-label block mb-8">My Philosophy</span>

          <blockquote className="font-serif italic text-[clamp(20px,2.4vw,28px)] text-cream leading-[1.45] mb-8">
            I believe that people perform at their best when they feel seen, supported, challenged and trusted. That's why I place as much value on developing people as I do on delivering results.
          </blockquote>

          <div className="accent-line-center" />
        </div>
      </div>
    </section>
  );
}
