import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const beliefRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const body = bodyRef.current;
    const belief = beliefRef.current;
    if (!section || !heading || !body || !belief) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(heading.children, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: heading, start: 'top 80%', end: 'top 55%', scrub: 0.5 },
      });

      gsap.fromTo(body.children, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: body, start: 'top 80%', end: 'top 55%', scrub: 0.5 },
      });

      gsap.fromTo(belief, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: belief, start: 'top 85%', end: 'top 65%', scrub: 0.5 },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="approach" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#0D0D0D' }}>
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div ref={headingRef} className="mb-12 lg:mb-16">
          <span className="section-label block mb-4">The Manifesto</span>
          <h2 className="font-display font-bold text-[clamp(24px,3vw,38px)] text-cream leading-[1.2] max-w-[800px]">
            Human Capability: The Competitive Advantage Organisations Cannot Afford to Ignore
          </h2>
        </div>

        <div ref={bodyRef} className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-8 max-w-[1000px]">
          <p className="text-[15px] text-warmgrey leading-[1.75]">
            Every organisation is investing in technology to prepare for the future. Artificial Intelligence, automation, digital transformation and data have become strategic priorities across every industry. Yet despite these investments, many organisations continue to face the same challenges — slow execution, disengaged teams, leadership fatigue, siloed decision-making, and cultures struggling to adapt to constant change.
          </p>
          <p className="text-[15px] text-warmgrey leading-[1.75]">
            The question is no longer whether organisations have the right technology. The question is whether they have the human capability to realise its full value. Technology can automate tasks. It cannot build trust. It cannot create ownership. It cannot inspire courage, strengthen relationships, or help people navigate uncertainty with confidence. These remain uniquely human capabilities — and they are becoming the defining competitive advantage of the modern organisation.
          </p>
          <p className="text-[15px] text-warmgrey leading-[1.75]">
            I help organisations intentionally develop those capabilities. My work is built on a simple belief: extraordinary business performance begins with extraordinary human capability. I partner with executive teams to create the conditions where people do not simply perform — they flourish. By strengthening leadership, building cohesive teams, improving organisational alignment and fostering cultures of accountability, clarity and trust, organisations unlock sustainable performance rather than short-term results.
          </p>
          <p className="text-[15px] text-warmgrey leading-[1.75]">
            The organisations that thrive over the next decade will not be those with the best technology alone. They will be those that know how to bring out the very best in their people. Whether I am working with executive teams, delivery organisations, transformation programmes or emerging leaders, my purpose remains the same: to create the conditions where people, teams and organisations thrive together. Because when people thrive, performance follows.
          </p>
        </div>

        <div ref={beliefRef} className="mt-12 lg:mt-16 pt-10 border-t border-cream/[0.06]">
          <blockquote className="max-w-[700px]">
            <p className="text-[18px] lg:text-[20px] text-cream leading-[1.6] italic mb-4">
              &ldquo;I believe that people perform at their best when they feel seen, supported, challenged, and trusted. That is why I place as much value on high performance and delivery as I do on growing people into confident leaders.&rdquo;
            </p>
            <footer className="text-[13px] text-dim tracking-[0.06em] uppercase">
              — Strategy Execution Leader
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
