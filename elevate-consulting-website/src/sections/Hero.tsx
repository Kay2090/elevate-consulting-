import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    if (!section || !line || !content || !image) return;

    const ctx = gsap.context(() => {
      const els = Array.from(content.children);
      gsap.set(els, { y: 24, opacity: 0 });
      gsap.set(line, { scaleX: 0, transformOrigin: 'left' });
      gsap.set(image, { opacity: 0, scale: 1.03 });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(image, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' });
      tl.to(line, { scaleX: 1, duration: 0.8, ease: 'power2.out' }, '-=0.9');
      tl.to(els, { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power2.out' }, '-=0.5');

      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=130%', pin: true, scrub: 0.6,
          onLeaveBack: () => {
            gsap.set(els, { y: 0, opacity: 1 });
            gsap.set(line, { scaleX: 1 });
            gsap.set(image, { opacity: 1, scale: 1 });
          },
        },
      });

      scrollTl.fromTo(els, { y: 0, opacity: 1 }, { y: -24, opacity: 0, ease: 'power2.in', stagger: 0.02 }, 0);
      scrollTl.fromTo(line, { scaleX: 1 }, { scaleX: 0, transformOrigin: 'right', ease: 'power2.in' }, 0);
      scrollTl.fromTo(image, { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.02, ease: 'power2.in' }, 0.12);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden z-10" style={{ backgroundColor: '#0C0B0A' }}>
      <div ref={imageRef} className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%] z-0" style={{ willChange: 'opacity, transform' }}>
        <img src="/hero_portrait.jpg" alt="Portrait" className="w-full h-full object-cover" style={{ objectPosition: 'center 15%' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0B0A] via-[#0C0B0A]/75 to-[#0C0B0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0B0A]/40 via-transparent to-[#0C0B0A]/70" />
      </div>

      <div className="relative z-[2] flex items-center h-full px-6 sm:px-10 lg:px-[6vw]">
        <div ref={contentRef} className="max-w-[580px]">
          <div style={{ willChange: 'transform, opacity' }}>
            <span className="section-label">Organisational Performance &amp; Human Potential</span>
          </div>

          <div ref={lineRef} className="accent-line my-6" />

          <h1 style={{ willChange: 'transform, opacity' }} className="font-display font-bold text-[clamp(30px,4.2vw,52px)] text-cream leading-[1.12] mb-6">
            The future of organisational performance is human.
          </h1>

          <p style={{ willChange: 'transform, opacity' }} className="text-[15px] text-warmgrey leading-[1.75] mb-8">
            As AI transforms how organisations operate, the greatest competitive advantage won't be technology alone. It will be the organisations that know how to unlock the full potential of their people.
          </p>

          <div style={{ willChange: 'transform, opacity' }} className="flex flex-wrap gap-4">
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="pill-btn">
              Book a discovery call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
