import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Home', target: '#home' },
    { name: 'Classes', target: '#classes' },
    { name: 'Trainers', target: '#trainers' },
    { name: 'Membership', target: '#membership' },
    { name: 'Contact', target: '#contact' },
  ];

  const handleScroll = (e, target) => {
    e.preventDefault();
    setMobileOpen(false);
    const element = document.querySelector(target);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'navbar-scrolled' : 'bg-transparent'}`}>
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12 py-4">
        <a
          href="#home"
          onClick={(e) => handleScroll(e, '#home')}
          className="font-display-lg text-xl font-extrabold tracking-tight text-white uppercase select-none"
        >
          IRON<span className="text-primary-container">&amp;</span>LIME
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.target}
              onClick={(e) => handleScroll(e, link.target)}
              className="font-label-bold text-xs tracking-wider uppercase text-on-surface-variant hover:text-white transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#membership"
            onClick={(e) => handleScroll(e, '#membership')}
            className="bg-primary-container text-on-primary-container px-5 py-2 rounded font-label-bold text-xs tracking-wider uppercase hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,83,87,0.2)]"
          >
            Join Hub
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>
      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.target}
              onClick={(e) => handleScroll(e, link.target)}
              className="font-label-bold text-sm tracking-wider uppercase text-on-surface-variant hover:text-white transition-colors py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
