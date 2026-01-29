import React from 'react';
import { motion } from 'framer-motion';

const ContactWhatsApp: React.FC = () => {
  const whatsappNumber = "5511999999999"; // Substituir pelo número real
  const message = encodeURIComponent("Prezados, necessito de uma análise jurídica estratégica imediata.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="relative py-20 md:py-32 px-6 bg-background-dark overflow-hidden" id="contact">
      {/* Background Decorative Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30 md:opacity-40">
        {/* Geometric Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] md:opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#c5a059 1px, transparent 1px), linear-gradient(90deg, #c5a059 1px, transparent 1px)`,
            backgroundSize: '30px 30px md:40px 40px'
          }}
        ></div>
        {/* Centered Soft Glow */}
        <motion.div
          animate={{
            opacity: [0.1, 0.15, 0.1],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12)_0%,transparent_60%)] will-change-transform"
        />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent"></div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Content Column */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-500 text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-black">Resposta Imediata</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif text-white leading-[1.2] md:leading-tight">
                Comunicação <br />
                <span className="italic font-light text-accent-gold">Estratégica & Ágil.</span>
              </h2>
            </div>

            <p className="text-base md:text-xl text-slate-400 font-light leading-relaxed max-w-lg">
              Para demandas que exigem prontidão e sigilo absoluto. Nossa linha direta via WhatsApp permite o início imediato do protocolo de análise.
            </p>

            <div className="flex flex-col gap-5 md:gap-6 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-accent-gold text-[18px] md:text-[20px]">lock</span>
                </div>
                <div>
                  <h4 className="text-white text-[12px] md:text-[13px] font-bold uppercase tracking-wider mb-1">Criptografia Total</h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Suas informações protegidas pelos mais altos padrões de segurança.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-accent-gold text-[18px] md:text-[20px]">speed</span>
                </div>
                <div>
                  <h4 className="text-white text-[12px] md:text-[13px] font-bold uppercase tracking-wider mb-1">Triagem em {'<'} 15min</h4>
                  <p className="text-slate-500 text-[11px] leading-relaxed">Primeiro contato para entendimento e direcionamento ao sócio especialista.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Card Column */}
          <div className="relative mt-8 lg:mt-0">
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-white/5 rounded-[2.5rem] pointer-events-none hidden sm:block"></div>

            <div className="glass-card p-8 md:p-12 rounded-[2rem] border border-white/10 relative overflow-hidden group">
              <div className="flex flex-col items-center text-center gap-6 md:gap-8 relative z-10">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-white/[0.02] border border-white/10 flex items-center justify-center p-4">
                  <div className="w-full h-full border-2 border-dashed border-accent-gold/30 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-accent-gold text-[36px] md:text-[40px]">chat_bubble</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl md:text-3xl font-serif text-white">Inicie o Protocolo Agora</h3>
                  <p className="text-slate-400 text-sm font-light">Conecte-se ao nosso conselho através do <br className="hidden md:block" />canal exclusivo de atendimento.</p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full gold-glow-button text-white font-black uppercase text-[10px] md:text-[11px] tracking-[0.25em] py-5 md:py-6 rounded-2xl flex items-center justify-center gap-3 group/btn transition-transform active:scale-[0.98]"
                >
                  <span className="material-symbols-outlined text-[18px] md:text-[20px]">chat</span>
                  Abrir Conexão Direta
                </a>

                <div className="pt-6 border-t border-white/5 w-full">
                  <p className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-[0.15em] font-medium italic">
                    "Disponibilidade ininterrupta para parceiros estratégicos"
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Badges - Optimized for Mobile */}
            <div className="absolute -top-4 -right-2 md:-top-6 md:-right-6 glass-card px-4 md:px-5 py-2 md:py-3 rounded-full border border-white/10 shadow-2xl animate-float">
              <div className="flex items-center gap-2">
                <span className="text-accent-gold font-bold text-[10px] md:text-xs font-serif uppercase tracking-wider">SLA 24/7 Ativo</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactWhatsApp;