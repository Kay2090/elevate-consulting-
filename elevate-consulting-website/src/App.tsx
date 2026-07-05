import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Challenge from './sections/Challenge';
import HowIHelp from './sections/HowIHelp';
import Philosophy from './sections/Philosophy';
import WhyNow from './sections/WhyNow';
import About from './sections/About';
import Contact from './sections/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      const snapTrigger = ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.18, max: 0.45 },
          delay: 0,
          ease: 'power2.out',
        },
      });

      return () => { snapTrigger.kill(); };
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => { ScrollTrigger.getAll().forEach((st) => st.kill()); };
  }, []);

  return (
    <main className="relative" style={{ backgroundColor: '#0C0B0A' }}>
      <Navbar />
      <div className="grain-overlay" />

      <Hero />
      <Challenge />
      <HowIHelp />
      <Philosophy />
      <WhyNow />
      <About />
      <Contact />
    </main>
  );
}

export default App;
