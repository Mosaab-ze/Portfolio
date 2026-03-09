'use client';

import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import GlassCard from '@/components/ui/GlassCard';
import { PORTFOLIO_DATA } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="section-container py-20">
      <div className="container-inner">
        <SectionTitle title={education.title} />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8 max-w-4xl mx-auto"
        >
          {education.entries.map((entry, index) => (
            <motion.div key={index} variants={staggerItem}>
              <GlassCard delay={index * 0.2} className="relative overflow-hidden">
                {/* Timeline connector */}
                {index < education.entries.length - 1 && (
                  <div className="absolute bottom-0 left-12 w-0.5 h-20 bg-gradient-to-b from-neon-blue to-transparent" />
                )}

                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center gap-3">
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(0, 212, 255, 0.3)',
                          '0 0 30px rgba(0, 212, 255, 0.8)',
                          '0 0 10px rgba(0, 212, 255, 0.3)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan flex items-center justify-center text-white font-bold text-lg border-2 border-dark-800"
                    >
                      {entry.logo}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <motion.h3
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className="text-xl md:text-2xl font-bold text-white mb-2"
                    >
                      {entry.degree}
                    </motion.h3>

                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="mb-3"
                    >
                      <p className="text-neon-blue font-semibold">{entry.school}</p>
                      <p className="text-gray-400 text-sm">{entry.location}</p>
                      <p className="text-gray-500 text-sm">{entry.period}</p>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="text-gray-300 mb-4"
                    >
                      {entry.description}
                    </motion.p>

                    {/* Highlights */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="flex flex-wrap gap-2"
                    >
                      {entry.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-xs font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
