'use client';

import { motion } from 'framer-motion';
import { ChevronDown, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/lib/constants';
import AnimatedText from '@/components/ui/AnimatedText';
import ParticlesScene from '@/components/three/ParticlesScene';

export default function Hero() {
  const { hero, contact } = PORTFOLIO_DATA;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background with particles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <ParticlesScene />
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(0, 212, 255, 0.1) 25%, rgba(0, 212, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 212, 255, 0.1) 75%, rgba(0, 212, 255, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 212, 255, 0.1) 25%, rgba(0, 212, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 212, 255, 0.1) 75%, rgba(0, 212, 255, 0.1) 76%, transparent 77%, transparent)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-blue/30 bg-neon-blue/10"
            whileHover={{ border: 'var(--color-neon-blue)', backgroundColor: 'rgba(0, 212, 255, 0.2)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue" />
            </span>
            <p className="text-sm text-neon-blue font-medium">{hero.status}</p>
          </motion.div>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={itemVariants} className="mb-6">
          <p className="text-neon-blue text-lg mb-2 font-light">{hero.tagline}</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <AnimatedText
              text={hero.mainText}
              className="neon-text block"
              type="stagger"
            />
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-xl md:text-2xl text-gray-400 mb-4">
            {hero.subtitle}
          </p>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            {hero.description}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link
            href="#projects"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan text-dark-900 font-semibold hover:shadow-glow transition-all duration-300 group"
          >
            <span className="flex items-center justify-center gap-2">
              {hero.cta.primary}
              <ExternalLink size={18} />
            </span>
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 rounded-lg border-2 border-neon-blue text-neon-blue font-semibold hover:bg-neon-blue/10 transition-all duration-300"
          >
            {hero.cta.secondary}
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-6 mb-12"
        >
          <motion.a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-lg border border-white/10 text-gray-400 hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300"
          >
            <Github size={20} />
          </motion.a>
          <motion.a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-lg border border-white/10 text-gray-400 hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a
            href={contact.email}
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-lg border border-white/10 text-gray-400 hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300"
          >
            <Mail size={20} />
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center"
        >
          <div className="p-3 rounded-lg border border-white/10 text-gray-400 hover:text-neon-blue transition-colors">
            <ChevronDown size={24} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
