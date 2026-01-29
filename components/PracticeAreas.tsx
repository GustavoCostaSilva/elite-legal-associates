import React, { memo } from 'react';
import { motion, Variants } from 'framer-motion';
import { PRACTICE_AREAS } from '../constants';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const PracticeAreas: React.FC = () => {
  return (
    <section className="relative py-16 md:py-40 px-6 bg-background-dark overflow-hidden" id="practice-areas">
      {/* Background Decorative Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Light Beam */}
        <motion.div
          animate={{
            opacity: [0.03, 0.07, 0.03],
            rotate: [15, 20, 15],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[80%] md:w-[60%] h-[120%] bg-gradient-to-r from-accent-gold/15 via-transparent to-transparent blur-[80px] md:blur-[120px] origin-top-left will-change-transform"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.015] md:opacity-[0.02]">
          <h2 className="text-[30vw] md:text-[20vw] font-serif font-bold text-white leading-none">EXPERTISE</h2>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-12 mb-16 md:mb-24"
        >
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex items-center gap-3 md:gap-4">
              <span className="w-8 md:w-12 h-[1px] bg-accent-gold"></span>
              <span className="text-accent-gold text-[9px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-black">Section 02</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-serif text-white leading-[1.15] md:leading-[1.1]">
              Nossas Verticais de <br className="hidden sm:block" />
              <span className="italic font-light text-accent-gold">Atuação Estratégica</span>
            </h2>
          </div>

          <div className="max-w-md w-full">
            <p className="text-slate-400 text-base md:text-lg font-light leading-relaxed border-l border-accent-gold/30 pl-6 md:pl-8">
              Arquitetura jurídica desenhada para proteger o presente e viabilizar operações de alta complexidade.
            </p>
          </div>
        </motion.div>

        {/* The Authority Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {PRACTICE_AREAS.map((area, index) => (
            <motion.div
              key={area.id}
              variants={itemVariants}
              className="group relative min-h-[380px] md:h-[450px] flex flex-col justify-between p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-accent-gold/30 transition-all duration-700 overflow-hidden"
            >
              {/* Card Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-b from-accent-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"></div>

              {/* Card Content */}
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-10 md:mb-12">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent-gold/10 group-hover:border-accent-gold/20 transition-all duration-500">
                    <span className="material-symbols-outlined text-accent-gold text-[28px] md:text-[32px] font-light">
                      {area.icon}
                    </span>
                  </div>
                  <span className="text-white/10 text-4xl md:text-5xl font-serif font-bold group-hover:text-accent-gold/20 transition-colors duration-500">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-serif text-white mb-3 md:mb-4 group-hover:text-accent-gold transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light group-hover:text-slate-200 transition-colors duration-300">
                  {area.description}
                </p>
              </div>

              <div className="relative z-10 pt-6 md:pt-8 border-t border-white/5 flex items-center justify-between group-hover:border-accent-gold/20 transition-colors">
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] md:tracking-[0.3em] text-accent-gold font-bold">Ver Protocolo</span>
                <button className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-gold group-hover:border-accent-gold transition-all duration-500">
                  <span className="material-symbols-outlined text-white text-[16px] md:text-[18px] group-hover:text-primary">
                    arrow_outward
                  </span>
                </button>
              </div>

              {/* Hover Grain Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] pointer-events-none transition-opacity duration-700"
                style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA for Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-16 md:mt-32 flex justify-center"
        >
          <div className="flex flex-col items-center gap-8 md:gap-10 px-4">
            <div className="flex flex-col items-center gap-2">
              <span className="w-8 h-[1px] bg-accent-gold/30"></span>
              <p className="text-slate-500 text-[9px] md:text-[10px] uppercase tracking-[0.5em] md:tracking-[0.6em] font-black">Consulta Especializada</p>
            </div>

            <a
              href="#contact"
              className="w-full sm:w-auto gold-glow-button text-white font-black uppercase text-[10px] md:text-[11px] tracking-[0.2em] px-8 md:px-12 py-5 md:py-6 rounded-2xl flex items-center justify-center gap-4 group"
            >
              Explorar Soluções
              <span className="material-symbols-outlined text-[18px] md:text-[20px] group-hover:translate-x-1 transition-transform">east</span>
            </a>

            <p className="text-slate-600 text-[10px] md:text-[11px] font-light italic max-w-xs text-center leading-relaxed">
              "Cada demanda é tratada como um projeto único de engenharia jurídica."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PracticeAreas;