'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { PORTFOLIO_DATA } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Contact() {
  const { contact } = PORTFOLIO_DATA;

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/mosabzerrad',
      href: contact.github,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/mosabzerrad',
      href: contact.linkedin,
    },
  ];

  return (
    <section id="contact" className="section-container py-20">
      <div className="container-inner max-w-2xl">
        <SectionTitle
          title={contact.title}
          subtitle={contact.subtitle}
          centered
        />

        {/* Contact Methods */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={index}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={staggerItem}
                whileHover={{ translateY: -5 }}
                className="group relative pb-6"
              >
                <div className="glass glass-hover rounded-xl p-6 flex flex-col items-center text-center h-full">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 p-3 rounded-lg bg-neon-blue/10 text-neon-blue group-hover:bg-neon-blue/20 group-hover:shadow-glow transition-all duration-300"
                  >
                    <Icon size={24} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {method.label}
                  </h3>
                  <p className="text-sm text-gray-400 group-hover:text-neon-blue transition-colors duration-300">
                    {method.value}
                  </p>
                  <motion.div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center justify-center"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight size={16} className="text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Quick Contact Form */}
        <motion.form
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 glass glass-hover rounded-xl p-8"
        >
          <motion.div variants={staggerItem}>
            <label htmlFor="name" className="block text-white font-semibold mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-neon-blue focus:bg-white/10 transition-all duration-300 outline-none"
            />
          </motion.div>

          <motion.div variants={staggerItem}>
            <label htmlFor="email" className="block text-white font-semibold mb-2">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-neon-blue focus:bg-white/10 transition-all duration-300 outline-none"
            />
          </motion.div>

          <motion.div variants={staggerItem}>
            <label htmlFor="message" className="block text-white font-semibold mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-neon-blue focus:bg-white/10 transition-all duration-300 outline-none resize-none"
            />
          </motion.div>

          <motion.button
            variants={staggerItem}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan text-dark-900 font-semibold hover:shadow-glow transition-all duration-300"
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-sm mt-12"
        >
          © 2024 MOSAB Zerrad. All rights reserved. Crafted with passion and code.
        </motion.p>
      </div>
    </section>
  );
}
