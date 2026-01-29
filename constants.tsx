
import { PracticeArea, Testimonial, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Institucional', href: '#' },
  { label: 'Áreas de Atuação', href: '#practice-areas' },
  { label: 'O Escritório', href: '#about' },
  { label: 'Reconhecimento', href: '#testimonials' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corporate',
    title: 'Estratégia Societária',
    description: 'Mitigação de riscos em fusões, aquisições e estruturação de governança para grupos empresariais.',
    icon: 'gavel',
  },
  {
    id: 'estate',
    title: 'Gestão Patrimonial',
    description: 'Soluções jurídicas para a preservação de ativos e planejamento sucessório com rigor técnico e discrição.',
    icon: 'history_edu',
  },
  {
    id: 'ip',
    title: 'Ativos Intangíveis',
    description: 'Blindagem jurídica de propriedade intelectual e gestão estratégica de marcas em mercados globais.',
    icon: 'lightbulb',
  },
  {
    id: 'defense',
    title: 'Direito Penal Econômico',
    description: 'Atuação consultiva e contenciosa em casos de alta complexidade envolvendo crimes financeiros e compliance.',
    icon: 'shield',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "A condução estratégica do nosso processo de sucessão foi impecável. A Elite Legal demonstrou um rigor técnico que trouxe segurança para todos os acionistas envolvidos.",
    author: 'Ricardo Mendes',
    role: 'Diretor Executivo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_GVwjgb0j0vr4eey9o2HhKaY-VJJaVdnSao6t1gT_zwKbMWQpRyT1GdSXXIfZgepz_oVojSPAohNxbCnoB3tZXJaTmOGo6glyC50f56QeQylj3mBTVbAuxKL7h8MdiTdIMHnaKMY5JJnLydBdNe9M6LC6F1PhMCt0pU0gjI9E7MXIReq4cDKJmIq_CFLS6t6Y9gD7ftLVYQgUxNUrOLD08jx17ukwdcvNCPcI_WkbDXOEXhmNmMXPCfkCkR6FFkY75OCTlAd4m_xC',
  },
  {
    id: '2',
    quote: "A inteligência jurídica aplicada à nossa expansão internacional foi o diferencial para a viabilização de novos negócios com total conformidade regulatória.",
    author: 'Beatriz Fontes',
    role: 'Conselheira de Administração',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwese1lUlsthIS2dOV3dsEDx30NX5VRNmy8FwXCxTGrjzVx7Cv6fK6dalWR61SXLGP_EypRwWryaNNmt3afVjBa0ae9-xShnNbttpQENL457KH3RqGXwe8TaTP7quEXfH4BVmrP1Yd1t5SezmlpIzCvDDAbMFD3LbdtYuXR05HrU9kA9WsKYvKi3jEcO-DPO8GF-mNxKuS2-2T1kj4VNr421QCvT1jirTpT3TcWJTg7zb2zrXJx6sqpNLyC54GK4EBa59AADEhDWSC',
  },
];

export const IMAGES = {
  heroBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChb1kcKiDjXgZYOl1HMTXeGzJREm2nZaja82vwAsZqPfsvuH-88__63P-VFZgZ3yNkGK32Zpi4JNEFip6k42r7lVsqyIPSBrSquel4hNkZzKoYj8_lZdBH3lI3rDUABm4AI7qNZ22Fg_8uzTP88BSUXfXQ_-WhVCDLq_sT0XIQ03lIdPQeZdsquXFWrxp5UBSWO5m3xWeRx2X_dGz_kVR_sLB6t2_yijZwOz84zhDZwtQvcbadICeP9Guf7OgtorQ2jwIdl9Jw6RIs',
  justiceStatue: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsLIzvJiIB09rS6hYVMOq66l8CteWBu0rsKY6BhNXv_Vc5pH8HlaJKROb-EyBYZEYqxAT7jiUiPNDVYNxIB5vyyXMf835Qt1d4HsPMA773U2soLOTFHzNJxaeqyc8ovrr47EfNQKovK1I6HIojlUPDN-GdfCUA1irzkyD4j14jWXx0rtxfP0tHZuDcttBiqu7znSHVwmwTb2MMX2H1PZeZTIjgTwIi3niYbGNQaVrPiOz-W1LeSaoEiCUon-ASjxiQrqfGLcPbYG5w',
  aboutTeam: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChsnImZR1OaGB6DjTPnVuRmGHUaPCimzsa4hbXxFemAuLHIFxVHQjotoW98kcKpXX7n1eg9EFrL5d0Sg7nBtERAlPuLYDNBmyfLb1pa6_EZB0cPBGOcB1KRsTuXWtURLGl-vja3SlI-Ynl4QMmFQOCqsH65aDOe8MkIqTqONx3rk4hfRPZdTvuw1Nn0M1o_KkWz6pZ5pFJj_-qWNxuGTOaZqvQdyinM0l43rt2wiznf8g5RV3wotSZ1dmz7bD_r7hjI-BnXeW3aI99',
};
