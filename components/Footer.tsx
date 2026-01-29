
import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const whatsappNumber = "5511999999999";
  const message = encodeURIComponent("Olá, gostaria de falar com um especialista jurídico.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <footer className="relative bg-background-dark pt-32 pb-12 overflow-hidden border-t border-white/5">
      {/* Background Decorative Element - Large Watermark */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 pointer-events-none select-none opacity-[0.02]">
        <span className="text-[25vw] font-serif font-black text-white leading-none whitespace-nowrap">ELITE LEGAL</span>
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 pb-20 border-b border-white/5">
          
          {/* Brand & Philosophy */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-4 group cursor-pointer w-fit">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-accent-gold/5 border border-accent-gold/20 group-hover:bg-accent-gold/10 transition-all duration-500">
                <span className="material-symbols-outlined text-accent-gold text-[28px]">account_balance</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif tracking-[0.1em] text-[20px] font-bold leading-none">Elite Legal</span>
                <span className="text-accent-gold/60 text-[9px] uppercase tracking-[0.3em] font-medium mt-1">Associates</span>
              </div>
            </div>
            
            <p className="text-slate-400 text-lg font-light leading-relaxed max-w-md">
              Arquitetando soluções jurídicas que transcendem o óbvio. Nosso compromisso é com a proteção do seu legado através do rigor técnico absoluto e discrição total.
            </p>

            <div className="flex items-center gap-6">
              {['facebook', 'linkedin', 'instagram'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-accent-gold hover:border-accent-gold/40 hover:bg-accent-gold/5 transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {social === 'linkedin' ? 'share' : social === 'instagram' ? 'photo_camera' : 'public'}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <h4 className="text-white text-[10px] uppercase tracking-[0.5em] font-black">Navegação</h4>
            <ul className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-slate-400 hover:text-accent-gold text-sm font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-accent-gold group-hover:w-3 transition-all"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h4 className="text-white text-[10px] uppercase tracking-[0.5em] font-black">Escritórios Estratégicos</h4>
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="flex flex-col gap-4">
                <span className="text-accent-gold text-[10px] uppercase tracking-widest font-bold">São Paulo</span>
                <address className="not-italic text-slate-400 text-sm font-light leading-relaxed">
                  Av. Brigadeiro Faria Lima, 3477<br />
                  14º Andar - Itaim Bibi<br />
                  São Paulo, SP
                </address>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-accent-gold text-[10px] uppercase tracking-widest font-bold">Contato Global</span>
                <div className="flex flex-col gap-2">
                  <a href="tel:+551155550199" className="text-white text-sm font-medium hover:text-accent-gold transition-colors">+55 (11) 5555-0199</a>
                  <a href="mailto:exclusivo@elitelegal.com.br" className="text-slate-400 text-sm font-light hover:text-white transition-colors">exclusivo@elitelegal.com.br</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="text-slate-600 text-[9px] uppercase tracking-[0.2em] font-bold">
              © {currentYear} Elite Legal Associates. Registered Practice.
            </p>
            <div className="hidden md:block w-[1px] h-4 bg-white/5"></div>
            <div className="flex gap-6">
              <a href="#" className="text-slate-600 hover:text-white text-[9px] uppercase tracking-[0.2em] transition-colors">Privacidade</a>
              <a href="#" className="text-slate-600 hover:text-white text-[9px] uppercase tracking-[0.2em] transition-colors">Compliance</a>
            </div>
          </div>

          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-glow-button text-white font-black uppercase text-[10px] tracking-[0.2em] px-8 py-4 rounded-full flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            Fale Conosco pelo WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
