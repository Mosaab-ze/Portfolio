'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { PORTFOLIO_DATA } from '@/lib/constants';

const accentStyles = {
  cyan: { border: 'border-neon-cyan/35 hover:border-neon-cyan/80', glow: 'from-neon-blue/30 via-neon-cyan/15 to-transparent', text: 'text-neon-cyan' },
  lime: { border: 'border-lime-400/35 hover:border-lime-400/80', glow: 'from-lime-400/30 via-emerald-400/15 to-transparent', text: 'text-lime-300' },
  purple: { border: 'border-neon-purple/35 hover:border-neon-purple/80', glow: 'from-neon-purple/30 via-violet-500/15 to-transparent', text: 'text-neon-purple' },
  blue: { border: 'border-blue-400/35 hover:border-blue-400/80', glow: 'from-blue-400/30 via-cyan-400/15 to-transparent', text: 'text-blue-300' },
  pink: { border: 'border-neon-pink/35 hover:border-neon-pink/80', glow: 'from-neon-pink/30 via-purple-500/15 to-transparent', text: 'text-neon-pink' },
};

export default function Certificates() {
  const { certificates } = PORTFOLIO_DATA;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollCards = (direction: 'next' | 'previous') => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-certificate-card]'));
    const nextIndex = direction === 'next' ? Math.min(activeIndex + 1, cards.length - 1) : Math.max(activeIndex - 1, 0);
    cards[nextIndex]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    setActiveIndex(nextIndex);
  };

  const goToCard = (index: number) => {
    trackRef.current?.querySelectorAll<HTMLElement>('[data-certificate-card]')[index]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    setActiveIndex(index);
  };

  const updateActiveCard = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-certificate-card]'));
    const trackLeft = track.getBoundingClientRect().left;
    const closest = cards.reduce((best, card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity });
    setActiveIndex(closest.index);
  };

  return (
    <section id="certificates" className="section-container overflow-hidden py-20">
      <div className="container-inner">
        <SectionTitle title={certificates.title} subtitle={certificates.subtitle} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} viewport={{ once: true }} className="relative">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-blue/30 bg-neon-blue/10 text-neon-cyan"><ShieldCheck size={20} /></div>
              <span><strong className="text-white">{certificates.credentials.length} credentials</strong> · swipe or use the controls</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-gray-500">{String(activeIndex + 1).padStart(2, '0')} / {String(certificates.credentials.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => scrollCards('previous')} disabled={activeIndex === 0} aria-label="Previous certificate" className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-white transition hover:border-neon-blue/50 hover:text-neon-cyan disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => scrollCards('next')} disabled={activeIndex === certificates.credentials.length - 1} aria-label="Next certificate" className="rounded-lg border border-neon-blue/35 bg-neon-blue/10 p-2.5 text-neon-cyan transition hover:bg-neon-blue/20 disabled:cursor-not-allowed disabled:opacity-35"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div ref={trackRef} onScroll={updateActiveCard} className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 [scrollbar-width:thin] [scrollbar-color:rgba(0,212,255,.5)_transparent]">
            {certificates.credentials.map((certificate, index) => {
              const style = accentStyles[certificate.accent as keyof typeof accentStyles];
              return (
                <motion.article key={certificate.image} data-certificate-card initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }} viewport={{ once: true, amount: 0.2 }} whileHover={{ y: -8, scale: 1.015 }} className={`group relative flex w-[min(84vw,340px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border ${style.border} bg-dark-900/90 p-5 shadow-xl transition-colors duration-300`}>
                  <div className={`absolute inset-x-0 top-0 h-36 bg-gradient-to-br ${style.glow}`} />
                  <div className="relative mb-6 flex items-start justify-between">
                    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-white p-1 shadow-lg"><img src={certificate.image} alt={`${certificate.title} certificate`} className="h-44 w-full rounded-lg bg-white object-contain transition duration-500 group-hover:scale-[1.03]" /></div>
                    <span className={`rounded-full border border-current/25 bg-dark-950/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] ${style.text}`}>Verified</span>
                  </div>
                  <div className="relative flex flex-1 flex-col">
                    <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.16em] ${style.text}`}>{certificate.category}</p>
                    <h3 className="text-xl font-bold leading-snug text-white">{certificate.title}</h3>
                    <p className="mt-2 text-sm text-gray-400">{certificate.issuer}</p>
                    <div className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold ${style.text}`}><ImageIcon size={15} /> Certificate image</div>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="flex justify-center gap-2" aria-label="Certificate slider progress">
            {certificates.credentials.map((certificate, index) => <button key={certificate.image} type="button" aria-label={`View ${certificate.title}`} onClick={() => goToCard(index)} className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-neon-cyan' : 'w-1.5 bg-white/20 hover:bg-white/50'}`} />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
