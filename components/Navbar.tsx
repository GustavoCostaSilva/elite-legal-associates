import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoverStyle, setHoverStyle] = useState<React.CSSProperties>({ opacity: 0, width: 0, transform: 'translate3d(0, 0, 0)' });
  const navContainerRef = useRef<HTMLDivElement>(null);
  const scrollTicking = useRef(false);

  const whatsappNumber = "5511999999999";
  const message = encodeURIComponent("Olá, gostaria de agendar uma consulta exclusiva.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollTicking.current) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          scrollTicking.current = false;
        });
        scrollTicking.current = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const containerRect = navContainerRef.current?.getBoundingClientRect();

    if (containerRect) {
      setHoverStyle({
        opacity: 1,
        width: rect.width,
        transform: `translate3d(${rect.left - containerRect.left}px, 0, 0)`,
        transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoverStyle(prev => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[60] flex justify-center transition-all duration-700 pointer-events-none ${scrolled ? 'pt-2 md:pt-4' : 'pt-6 md:pt-10'}`}>
        <nav
          className={`
            pill-nav relative flex items-center justify-between pointer-events-auto
            transition-all duration-700 ease-[cubic-bezier(0.2,0,0,1)]
            ${scrolled ? 'max-w-[1100px] h-[56px] md:h-[68px] px-2 md:px-3' : 'max-w-[1280px] h-[64px] md:h-[82px] px-3 md:px-4'}
            w-[92%] lg:w-[85%] xl:w-full rounded-full gpu-accel
          `}
        >
          {/* Logo */}
          <div className={`flex items-center gap-3 border-r border-white/10 group cursor-pointer shrink-0 transition-all duration-500
            ${scrolled ? 'md:gap-4 pl-4 md:pl-6 pr-4 md:pr-6' : 'md:gap-5 pl-4 md:pl-8 pr-4 md:pr-10'}
          `}>
            <div className={`flex items-center justify-center rounded-full bg-accent-gold/5 border border-accent-gold/10 group-hover:bg-accent-gold/15 transition-all
              ${scrolled ? 'w-8 h-8 md:w-9 md:h-9' : 'w-8 h-8 md:w-11 md:h-11'}
            `}>
              <span className={`material-symbols-outlined text-accent-gold font-light transition-all
                ${scrolled ? 'text-[18px] md:text-[20px]' : 'text-[18px] md:text-[24px]'}
              `}>
                account_balance
              </span>
            </div>
            <div className="flex flex-col">
              <span className={`text-white font-serif tracking-[0.05em] font-bold leading-none uppercase transition-all
                ${scrolled ? 'text-[13px] md:text-[14px]' : 'text-[13px] md:text-[16px]'}
              `}>Elite Legal</span>
              <span className="text-accent-gold/50 text-[7px] md:text-[9px] uppercase tracking-[0.2em] font-medium mt-1">Associates</span>
            </div>
          </div>

          {/* Links de Navegação (Desktop) */}
          <div
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-2 relative flex-grow justify-center px-6"
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="absolute inset-y-0 my-auto left-0 h-[60%] bg-white/[0.04] rounded-full pointer-events-none z-0 border border-white/5"
              style={hoverStyle}
            />

            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={handleMouseEnter}
                className="relative z-10 px-6 py-2.5 text-[13px] font-medium text-slate-400 hover:text-white transition-colors duration-300 whitespace-nowrap tracking-wide antialiased"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Call to Action & Toggle Mobile */}
          <div className="flex items-center pr-2 md:pr-4 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`gold-glow-button text-white font-black uppercase tracking-[0.15em] md:tracking-[0.2em] rounded-full transition-all duration-500
                ${scrolled
                  ? 'text-[9px] md:text-[10px] px-4 md:px-6 py-2 md:py-3'
                  : 'text-[9px] md:text-[11px] px-4 md:px-10 py-2.5 md:py-4'
                }
              `}
            >
              <span className="hidden sm:inline">Agendar Consulta</span>
              <span className="sm:hidden">Consultar</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden ml-3 p-1.5 text-white/70 hover:text-white transition-colors active:scale-90"
            >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] lg:hidden"
          >
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-background-dark/95 backdrop-blur-xl"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 w-[85%] max-w-sm h-full bg-slate-custom border-l border-white/5 p-10 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-20">
                <div className="flex flex-col">
                  <span className="text-white font-serif tracking-[0.1em] text-[18px] font-bold uppercase">Elite Legal</span>
                  <span className="text-accent-gold/50 text-[9px] uppercase tracking-[0.3em] font-medium">Associates</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/50 active:scale-90"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.1 }}
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-3xl font-serif italic text-slate-300 hover:text-accent-gold transition-colors flex items-center justify-between group"
                  >
                    {link.label}
                    <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">east</span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-6">
                <div className="h-[1px] w-full bg-white/5" />
                <div className="flex flex-col gap-4">
                  <span className="text-accent-gold/40 text-[9px] uppercase tracking-[0.4em] font-black">Escritório Central</span>
                  <p className="text-slate-500 text-sm font-light">
                    Av. Brigadeiro Faria Lima, 3477<br />
                    São Paulo, SP
                  </p>
                </div>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="gold-glow-button text-center text-white font-black uppercase text-[11px] tracking-[0.2em] py-5 rounded-2xl">
                  Iniciar Protocolo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;