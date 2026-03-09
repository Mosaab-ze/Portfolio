'use client';

import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import { PORTFOLIO_DATA } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="section-container py-20">
      <div className="container-inner">
        <SectionTitle title={about.title} />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-neon-cyan/20 to-dark-900 group-hover:from-neon-blue/40 group-hover:via-neon-cyan/40 transition-all duration-500" />
              <div className="absolute inset-0 rounded-2xl border-2 border-neon-cyan/30 group-hover:border-neon-cyan/60 transition-all duration-500" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                style={{
                  background: 'conic-gradient(from 0deg, rgba(0, 212, 255, 0.3), rgba(0, 229, 255, 0.5), rgba(0, 212, 255, 0.3))',
                }}
              />
              <div className="absolute inset-4 bg-dark-800 rounded-2xl flex items-center justify-center">
                <div className="text-6xl font-bold neon-text">MZ</div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {about.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-gray-300 text-lg leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10"
            >
              {about.stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <p className="text-neon-blue font-bold text-xl">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Tags */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center md:justify-start mt-12"
        >
          {about.tags.map((tag, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-sm font-medium hover:border-neon-blue/60 hover:bg-neon-blue/20 transition-all duration-300"
            >
              {tag}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
