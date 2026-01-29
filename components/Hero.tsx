import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

const Hero: React.FC = () => {
  const whatsappNumber = "5511999999999";
  const message = encodeURIComponent("Olá, gostaria de solicitar uma análise jurídica estratégica.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-56 pb-20 md:pb-32 overflow-hidden mesh-bg">
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/40 to-background-dark z-10"></div>
        <div className="absolute top-0 right-0 w-full lg:w-2/3 h-full opacity-20 lg:opacity-35">
          <img
            src={IMAGES.heroBg}
            alt=""
            className="w-full h-full object-cover grayscale animate-ken-burns gpu-accel"
            loading="eager"
          />
        </div>
        <div className="absolute top-[-5%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent-gold/5 blur-[80px] md:blur-[120px] rounded-full animate-float"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-16 relative z-20">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Content Column */}
          <div className="lg:col-span-8 flex flex-col gap-6 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6 md:gap-8"
            >
              <div className="flex items-center gap-3 md:gap-4 bg-white/[0.03] border border-white/10 px-4 md:px-6 py-2 md:py-2.5 rounded-full w-fit backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5 md:h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 md:h-2 w-2 bg-accent-gold"></span>
                </span>
                <span className="text-accent-gold text-[8px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-black antialiased">Rigor. Estratégia. Solução.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-8xl lg:text-[7.2rem] font-bold leading-[1.1] md:leading-[0.92] text-white font-sans tracking-tight">
                A inteligência <br className="hidden sm:block" />
                <span className="font-serif italic font-light text-accent-gold">que antecipa o êxito.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-2xl text-slate-300/70 max-w-2xl font-light leading-relaxed"
            >
              Não apenas interpretamos a lei. Projetamos soluções para proteger seu legado e viabilizar decisões complexas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-8 mt-4"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="gold-glow-button text-white font-black uppercase text-[10px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] px-8 md:px-10 py-4 md:py-5 rounded-full flex items-center justify-center gap-3 group text-center">
                <span className="material-symbols-outlined text-[18px] md:text-[20px]">chat</span>
                Diagnóstico Técnico
              </a>

              <button className="flex items-center justify-center sm:justify-start gap-4 text-white/60 hover:text-white transition-all group py-2">
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full border border-white/10 group-hover:border-accent-gold transition-all">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px]">play_arrow</span>
                </span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold">Ver Abordagem</span>
              </button>
            </motion.div>
          </div>

          {/* Side Visual - Adjusted for Tablet/Desktop, Hidden on Small Mobile for performance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 hidden sm:block relative mt-12 lg:mt-0"
          >
            <div className="relative group max-w-sm mx-auto lg:max-w-none">
              <div className="absolute -inset-4 border border-white/5 rounded-3xl pointer-events-none group-hover:border-accent-gold/20 transition-colors duration-1000"></div>
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl gpu-accel">
                <img
                  src={IMAGES.justiceStatue}
                  alt="Símbolo de Rigor"
                  className="w-full aspect-[3/4] object-cover grayscale brightness-90 group-hover:scale-105 transition-transform duration-[4s] ease-out"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 glass-card p-4 md:p-6 rounded-2xl z-20 animate-float shadow-2xl border border-white/10">
                <div className="flex flex-col gap-1">
                  <p className="text-[8px] md:text-[10px] font-black text-accent-gold uppercase tracking-[0.2em]">Resolução</p>
                  <p className="text-white text-base md:text-lg font-serif italic">Imediato & Estratégico</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;