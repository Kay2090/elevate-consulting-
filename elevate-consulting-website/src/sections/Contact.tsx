import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content.children, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 75%', end: 'top 50%', scrub: 0.5 },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative w-full py-[10vh] lg:py-[14vh]" style={{ backgroundColor: '#0C0B0A' }}>
      <div className="max-w-[800px] mx-auto px-6 sm:px-10 text-center">
        <div ref={contentRef}>
          <span className="section-label block mb-4">Contact</span>

          <h2 className="font-display font-bold text-[clamp(26px,3.2vw,40px)] text-cream leading-[1.15] mb-5">
            Ready to build an organisation where people and performance thrive together?
          </h2>

          <p className="text-[15px] text-warmgrey leading-relaxed mb-10">
            Let's start the conversation.
          </p>

          <div className="mb-10">
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn inline-flex"
            >
              Schedule a 30-minute conversation
            </a>
          </div>

          <div className="accent-line-center mb-8" />

          <div className="space-y-3">
            <a href="mailto:hello@elevate-consulting.co" className="flex items-center justify-center gap-3 text-[14px] text-warmgrey hover:text-amber transition-colors">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              hello@elevate-consulting.co
            </a>
            <div className="flex items-center justify-center gap-3 text-[14px] text-warmgrey">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              London &bull; Working globally
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 mt-20 pt-8 border-t border-cream/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-dim tracking-[0.04em]">&copy; {new Date().getFullYear()} Elevate Consulting</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-[11px] text-dim hover:text-warmgrey transition-colors">Privacy</a>
          <a href="#" className="text-[11px] text-dim hover:text-warmgrey transition-colors flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
