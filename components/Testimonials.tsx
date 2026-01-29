import React, { memo } from 'react';
import { motion, Variants } from 'framer-motion';
import { GridPattern } from './ui/grid-pattern';

type Testimonial = {
  name: string;
  role: string;
  image: string;
  company: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "A Elite Legal transformou a forma como gerimos nossos ativos internacionais. Sua visão estratégica é cirúrgica e traz segurança absoluta.",
    name: 'Ricardo Mendes',
    role: 'CEO',
    company: 'Mendes Capital',
    image: 'https://i.pravatar.cc/150?u=ricardo',
  },
  {
    quote: "A inteligência jurídica aplicada à nossa expansão foi o diferencial. O suporte é proativo, profissional e focado em resultados reais.",
    name: 'Sara Fontes',
    role: 'Diretora Executiva',
    company: 'Grupo Horizonte',
    image: 'https://i.pravatar.cc/150?u=sara',
  },
  {
    quote: "Entenderam nossos requisitos únicos e entregaram um protocolo de compliance que se ajusta perfeitamente às nossas operações diárias.",
    name: 'Imran Silva',
    role: 'Gerente Jurídico',
    company: 'Tech Global Br',
    image: 'https://i.pravatar.cc/150?u=imran',
  },
  {
    quote: "Desde o onboarding até o suporte contínuo, a equipe tem sido impecável. O rigor técnico é o padrão em cada interação.",
    name: 'Fatima Nogueira',
    role: 'Fundadora',
    company: 'Nogueira Investimentos',
    image: 'https://i.pravatar.cc/150?u=fatima',
  },
  {
    quote: "Sentimo-nos parceiros, não apenas clientes. Cada sessão estratégica traz um novo valor tangível para o nosso conselho de administração.",
    name: 'Usman Souza',
    role: 'CTO',
    company: 'Alpha Digital',
    image: 'https://i.pravatar.cc/150?u=usman',
  },
  {
    quote: "Confiamos na Elite Legal para gerir operações críticas. A plataforma de atendimento é intuitiva e o suporte é sempre estratégico.",
    name: 'Ayesha Santos',
    role: 'Product Lead',
    company: 'Innovate SA',
    image: 'https://i.pravatar.cc/150?u=ayesha',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6 }
  }
};

const Testimonials: React.FC = () => {
  return (
    <section className="relative w-full pt-20 md:pt-32 pb-24 md:pb-40 px-6 bg-background-dark overflow-hidden" id="testimonials">
      {/* Background Decorative Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none isolate">
        <motion.div
          animate={{
            opacity: [0.04, 0.08, 0.04],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.3)_0%,transparent_70%)] absolute top-0 left-0 h-full w-full will-change-transform"
        />
        {/* Subtle Bottom Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col gap-6 mb-20">
          <div className="flex items-center gap-4">
            <span className="w-12 h-[1px] bg-accent-gold"></span>
            <span className="text-accent-gold text-[11px] uppercase tracking-[0.5em] font-black">Section 04</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
            Resultados Reais, <br />
            <span className="italic font-light text-accent-gold">Vozes de Liderança.</span>
          </h2>
          <p className="text-slate-400 text-lg font-light max-w-2xl leading-relaxed">
            Veja como corporações e grupos familiares estão prosperando com nossa estratégia — histórias reais de impacto e crescimento seguro.
          </p>
        </div>

        <motion.div
          className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {testimonials.map(({ name, role, company, quote, image }, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group border-white/10 relative grid grid-cols-[auto_1fr] gap-x-4 overflow-hidden border border-dashed p-8 bg-white/[0.01] hover:bg-white/[0.03] hover:border-accent-gold/30 transition-all duration-500"
            >
              {/* Internal Grid Background */}
              <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full [mask-image:linear-gradient(white,transparent)] opacity-20 group-hover:opacity-40 transition-opacity">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/5 to-transparent [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
                  <GridPattern
                    width={20}
                    height={20}
                    x={-10}
                    y={2}
                    strokeDasharray="3"
                    className="stroke-white/10 absolute inset-0 h-full w-full"
                  />
                </div>
              </div>

              <img
                alt={name}
                src={image}
                loading="lazy"
                className="size-12 rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10"
              />
              <div className="relative z-10">
                <div className="space-y-0.5">
                  <p className="text-base font-semibold text-white group-hover:text-accent-gold transition-colors">{name}</p>
                  <span className="text-slate-500 block text-[10px] uppercase tracking-widest font-bold">
                    {role} @ {company}
                  </span>
                </div>
                <blockquote className="mt-5">
                  <p className="text-slate-400 text-sm font-light leading-relaxed group-hover:text-slate-200 transition-colors">
                    "{quote}"
                  </p>
                </blockquote>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;