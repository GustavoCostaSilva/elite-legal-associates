import React, { memo } from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { IMAGES } from '../constants';

const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 }
  }
};

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  // Simplified parallax transforms for better mobile performance
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  const stats = [
    { label: 'Anos de Legado', value: '30+', icon: 'history' },
    { label: 'Sucesso', value: '1.2k', icon: 'verified' },
    { label: 'Ativos', value: 'R$ 5B', icon: 'account_balance_wallet' },
  ];

  return (
    <section className="relative py-24 md:py-48 px-6 bg-background-dark overflow-hidden" id="about">
      {/* Background Decorative Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Animated Floating Orb - Simplified animation */}
        <motion.div
          animate={{
            x: [0, 20, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-60 md:w-80 h-60 md:h-80 bg-accent-gold/5 blur-[70px] md:blur-[90px] rounded-full will-change-transform"
        />

        {/* Background Text Watermark */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-[0.01] md:opacity-[0.012] select-none translate-x-1/4 md:translate-x-1/3 -translate-y-1/4">
          <span className="text-[20rem] md:text-[35rem] font-serif font-black text-white leading-none tracking-tighter italic">Elite</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-32 items-center">

          {/* Visual Column - Layered Composition */}
          <div className="lg:col-span-6 relative h-[450px] sm:h-[600px] md:h-[750px]">
            {/* Main Image with Parallax drift */}
            <motion.div
              style={{ y: y1 }}
              className="absolute top-0 left-0 w-[90%] md:w-[85%] h-[85%] md:h-[80%] rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-10 group gpu-accel"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent z-20" />
              <img
                src={IMAGES.aboutTeam}
                alt="Conselho Estratégico"
                className="w-full h-full object-cover grayscale brightness-110 group-hover:scale-105 transition-transform duration-[6s] ease-out"
                loading="lazy"
              />
            </motion.div>

            {/* Secondary Accent Image */}
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 right-0 w-[55%] md:w-[60%] h-[45%] md:h-[50%] rounded-2xl overflow-hidden border border-accent-gold/15 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] z-20 group gpu-accel hidden sm:block"
            >
              <div className="absolute inset-0 bg-accent-gold/5 mix-blend-overlay z-10" />
              <img
                src={IMAGES.justiceStatue}
                alt="Rigor Técnico"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 transition-transform duration-[6s] ease-out"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="text-white text-[8px] font-black uppercase tracking-[0.3em] drop-shadow-md">Nossa Essência</span>
              </div>
            </motion.div>

            {/* Floating Glass Highlight */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="absolute top-1/2 -left-4 md:-left-8 -translate-y-1/2 z-30 glass-card p-5 md:p-7 rounded-2xl md:rounded-3xl border border-white/10 hidden sm:block gpu-accel"
            >
              <div className="flex flex-col gap-3 md:gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent-gold text-[18px] md:text-[20px]">security</span>
                </div>
                <div>
                  <h4 className="text-white text-[10px] md:text-[11px] font-bold uppercase tracking-wider">Sigilo Total</h4>
                  <p className="text-slate-500 text-[9px] mt-0.5 leading-relaxed">Protocolos diplomáticos.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-6 flex flex-col gap-10 md:gap-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUpVariants}
              className="flex flex-col gap-6 md:gap-8"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <span className="w-10 h-[1px] bg-accent-gold/50"></span>
                <span className="text-accent-gold text-[9px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-black">Section 03</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-serif text-white leading-[1.1] md:leading-[1.05]">
                Engenharia jurídica <br />
                <span className="italic font-light text-accent-gold">de alta precisão.</span>
              </h2>
              <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
                Mais do que um escritório, somos uma <span className="text-white font-medium italic">boutique estratégica</span>. Nossa atuação é definida pela profundidade analítica para converter riscos em vantagens.
              </p>
            </motion.div>

            {/* Interactive Stats Grid */}
            <motion.div
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainerVariants}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={scaleInVariants}
                  className="flex flex-col gap-1.5 md:gap-2 group cursor-default gpu-accel"
                >
                  <span className="text-2xl sm:text-3xl md:text-4xl font-serif text-white group-hover:text-accent-gold transition-colors duration-500">{stat.value}</span>
                  <span className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-slate-500 font-bold">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Strategic Pillars */}
            <div className="space-y-4">
              {[
                { title: 'Conselho Multidisciplinar', desc: 'Sinergia entre juristas e estrategistas.' },
                { title: 'Presença Internacional', desc: 'Atuação em centros financeiros globais.' }
              ].map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1), duration: 0.6 }}
                  className="flex gap-5 md:gap-6 p-5 md:p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-accent-gold/20 transition-all group gpu-accel"
                >
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-gold/10 transition-colors shrink-0">
                    <span className="material-symbols-outlined text-accent-gold text-[16px] md:text-[18px]">adjust</span>
                  </div>
                  <div>
                    <h4 className="text-white text-[11px] md:text-[12px] font-bold uppercase tracking-widest">{pillar.title}</h4>
                    <p className="text-slate-500 text-[10px] md:text-[11px] mt-1">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-8 mt-4 pt-10 border-t border-white/5"
            >
              <button className="gold-glow-button text-white font-black uppercase text-[10px] tracking-[0.2em] px-10 py-5 rounded-full flex items-center justify-center gap-4 group">
                Nossa Governança
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-2 transition-transform">east</span>
              </button>

              <div className="flex items-center justify-center sm:justify-start gap-4">
                <div className="flex flex-col">
                  <span className="text-white font-serif italic text-base md:text-lg tracking-wide">Legacy of Trust</span>
                  <div className="flex gap-1 justify-center sm:justify-start">
                    {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-symbols-outlined text-accent-gold text-[9px] md:text-[10px] fill-1">star</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(About);