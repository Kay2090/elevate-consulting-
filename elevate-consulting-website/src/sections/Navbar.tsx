import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Challenge', id: 'challenge' },
  { label: 'Approach', id: 'approach' },
  { label: 'Philosophy', id: 'philosophy' },
  { label: 'About', id: 'about' },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
      <div className="bg-[#0C0B0A]/90 backdrop-blur-xl border-b border-cream/[0.04]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display font-bold text-[13px] text-cream tracking-[0.06em] uppercase hover:text-amber transition-colors">
            Elevate
          </button>
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}
                className="text-[11px] font-medium text-dim hover:text-cream transition-colors tracking-[0.04em] uppercase">
                {item.label}
              </button>
            ))}
          </div>
          <button onClick={() => scrollTo('contact')}
            className="hidden sm:flex items-center h-7 px-4 bg-amber text-deep text-[10px] font-semibold tracking-[0.08em] uppercase hover:bg-amber-light transition-colors">
            Get in touch
          </button>
        </div>
      </div>
    </nav>
  );
}
