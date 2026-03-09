'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / totalHeight) * 100;
      setProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-blue z-50"
      style={{
        width: `${progress}%`,
        boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)',
      }}
      transition={{ type: 'spring', stiffness: 100, damping: 30 }}
    />
  );
}
