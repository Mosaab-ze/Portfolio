'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const DOT_OFFSET = 4;
  const RING_OFFSET = 15;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Cache clickable elements
    const updateClickableElements = () => {
      const clickableElements = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, .group'
      );

      clickableElements.forEach((el) => {
        // Remove old listeners first
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
        
        // Add new listeners with event delegation
        el.addEventListener('mouseenter', handleMouseEnter, { passive: true });
        el.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      });

      return clickableElements;
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const handleMouseMove = (e: PointerEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;

      // Snap immediately on first move to avoid startup trailing.
      if (!hasInitialized.current) {
        ringX.current = e.clientX;
        ringY.current = e.clientY;
        hasInitialized.current = true;
      }

      // Dot stays locked to the pointer for maximum responsiveness.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - DOT_OFFSET}px, ${e.clientY - DOT_OFFSET}px, 0)`;
      }
    };

    // Initial setup
    let clickableElements = updateClickableElements();

    // Use passive listeners for better performance
    window.addEventListener('pointermove', handleMouseMove, { passive: true });

    // Animation loop for smooth cursor follow
    let animationFrameId: number;
    const animate = () => {
      // Ring follows quickly while keeping slight trailing effect.
      ringX.current += (mouseX.current - ringX.current) * 0.7;
      ringY.current += (mouseY.current - ringY.current) * 0.7;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.current - RING_OFFSET}px, ${ringY.current - RING_OFFSET}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Start animation loop
    animationFrameId = requestAnimationFrame(animate);

    // Re-cache clickable elements on DOM changes (debounced)
    let debounceTimer: NodeJS.Timeout;
    const observer = new MutationObserver(() => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        clickableElements = updateClickableElements();
      }, 500);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      clearTimeout(debounceTimer);

      clickableElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="fixed pointer-events-none z-[9999]" style={{ cursor: 'none' }}>
      {/* Dot cursor */}
      <div
        ref={dotRef}
        className={`w-2 h-2 bg-neon-blue rounded-full ${
          isHovering ? 'scale-150' : 'scale-100'
        }`}
        style={{
          willChange: 'transform',
        }}
      />

      {/* Ring cursor */}
      <div
        ref={ringRef}
        className={`w-[30px] h-[30px] border-2 border-neon-cyan rounded-full ${
          isHovering ? 'scale-150' : 'scale-100'
        }`}
        style={{
          willChange: 'transform',
        }}
      />
    </div>
  );
}
