'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Github, ExternalLink, Star } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import GlassCard from '@/components/ui/GlassCard';
import { PORTFOLIO_DATA } from '@/lib/constants';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function Projects() {
  const { experience } = PORTFOLIO_DATA;

  const featured = experience.projects.filter((p) => p.featured);
  const other = experience.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-container py-20">
      <div className="container-inner">
        <SectionTitle
          title={experience.title}
          subtitle="A collection of projects showcasing my full-stack development skills"
        />

        {/* Featured Projects */}
        {featured.length > 0 && (
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-white mb-8 flex items-center gap-3"
            >
              <Star className="text-neon-blue" />
              Featured Projects
            </motion.h3>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid lg:grid-cols-3 gap-8 mb-12"
            >
              {featured.map((project, index) => (
                <motion.div key={project.id} variants={staggerItem}>
                  <GlassCard delay={index * 0.1} className="h-full flex flex-col">
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-white mb-2">
                          {project.title}
                        </h4>
                        <p className="text-xs px-2 py-1 rounded-full bg-neon-blue/20 text-neon-blue w-fit">
                          {project.category}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-6 flex-grow">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <p className="text-xs text-gray-400 mb-2 font-semibold">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs rounded bg-white/5 border border-white/10 text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Role */}
                    <p className="text-xs text-neon-cyan mb-4 font-semibold">
                      {project.role}
                    </p>

                    {/* Links */}
                    <div className="flex gap-3 pt-4 border-t border-white/10">
                      {project.github && (
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-neon-blue transition-all duration-300 text-sm font-medium"
                        >
                          <Github size={16} />
                          GitHub
                        </Link>
                      )}
                      {project.demo && (
                        <Link
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue transition-all duration-300 text-sm font-medium"
                        >
                          <ExternalLink size={16} />
                          Demo
                        </Link>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Other Projects */}
        {other.length > 0 && (
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-white mb-8"
            >
              Other Projects
            </motion.h3>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {other.map((project, index) => (
                <motion.div key={project.id} variants={staggerItem}>
                  <GlassCard delay={index * 0.1} className="h-full flex flex-col">
                    {/* Header */}
                    <div className="mb-3">
                      <h4 className="text-base font-bold text-white mb-2">
                        {project.title}
                      </h4>
                      <p className="text-xs px-2 py-1 rounded-full bg-neon-blue/20 text-neon-blue w-fit">
                        {project.category}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-4 flex-grow line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-gray-400">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-2 pt-3 border-t border-white/10">
                      {project.github && (
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 py-2 rounded text-xs font-medium bg-white/5 hover:bg-white/10 text-gray-300 hover:text-neon-blue transition-all"
                        >
                          <Github size={14} />
                          Code
                        </Link>
                      )}
                      {project.demo && (
                        <Link
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 py-2 rounded text-xs font-medium bg-neon-blue/20 hover:bg-neon-blue/30 text-neon-blue transition-all"
                        >
                          <ExternalLink size={14} />
                          Demo
                        </Link>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
