'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { PORTFOLIO_DATA } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Certificates() {
  const { certificates } = PORTFOLIO_DATA;

  return (
    <section id="certificates" className="section-container py-20">
      <div className="container-inner">
        <SectionTitle title={certificates.title} subtitle={certificates.subtitle} />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificates.featured.map((certificate) => {
            const isLime = certificate.accent === 'lime';
            const accent = isLime ? 'from-lime-400 to-emerald-400' : 'from-neon-blue to-neon-cyan';
            const border = isLime ? 'border-lime-400/30 hover:border-lime-400/70' : 'border-neon-blue/30 hover:border-neon-cyan/70';
            const text = isLime ? 'text-lime-300' : 'text-neon-cyan';
            return (
              <motion.article key={certificate.title} variants={staggerItem} whileHover={{ y: -8 }} className={`group relative overflow-hidden rounded-2xl border ${border} bg-dark-900/70 p-5 backdrop-blur-md transition-colors duration-300`}>
                <div className={`absolute -right-20 -top-20 h-44 w-44 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-25`} />
                <div className="relative flex items-center gap-5">
                  <div className="shrink-0 rounded-xl bg-white p-1 shadow-lg"><img src={certificate.image} alt={`${certificate.title} certificate badge`} className="h-24 w-24 rounded-lg object-cover" /></div>
                  <div className="min-w-0 flex-1">
                    <div className={`mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${text}`}><ShieldCheck size={15} /> Verified credential</div>
                    <h3 className="text-xl font-bold text-white">{certificate.title}</h3><p className="mt-1 text-sm text-gray-400">{certificate.issuer}</p>
                    <a href={certificate.certificate} target="_blank" rel="noreferrer" className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold ${text} transition-transform hover:translate-x-1`}>View certificate <ExternalLink size={15} /></a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} viewport={{ once: true }} className="mt-8 max-w-5xl mx-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
          <div className="mb-5 flex items-center gap-3"><div className="rounded-lg bg-neon-blue/10 p-2 text-neon-blue"><Award size={20} /></div><div><h3 className="font-bold text-white">Credential archive</h3><p className="text-sm text-gray-400">Open any document to view the original certificate.</p></div></div>
          <div className="grid sm:grid-cols-2 gap-3">{certificates.archive.map((certificate) => <a key={certificate.file} href={certificate.file} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/5 bg-dark-800/60 px-4 py-3 text-sm transition-all hover:border-neon-blue/40 hover:bg-neon-blue/5"><FileText size={18} className="shrink-0 text-neon-blue" /><span className="flex-1 text-gray-300 group-hover:text-white">{certificate.title}</span><ExternalLink size={15} className="text-gray-500 group-hover:text-neon-cyan" /></a>)}</div>
        </motion.div>
      </div>
    </section>
  );
}
