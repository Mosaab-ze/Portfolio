'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import SectionTitle from '@/components/ui/SectionTitle';
import { PORTFOLIO_DATA } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    // GSAP animation for skill bars
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    skillBars.forEach((bar) => {
      gsap.from(bar, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="skills" className="section-container py-20">
      <div className="container-inner">
        <SectionTitle title={skills.title} />

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {skills.categories.map((category, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveCategory(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-neon-blue to-neon-cyan text-dark-900 shadow-glow'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:border-white/20'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {skills.categories[activeCategory].skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-white">{skill.name}</span>
                </div>
                <span className="text-sm text-neon-blue font-bold">{skill.level}%</span>
              </div>

              {/* Skill bar */}
              <div className="relative h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div
                  className="skill-bar-fill h-full bg-gradient-to-r from-neon-blue to-neon-cyan rounded-full shadow-glow"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
