import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PETAL_COLORS = [
  '#F59E1B', // Marigold Orange
  '#FCD34D', // Bright Marigold Gold
  '#9E1B32', // Royal Rose Maroon
  '#E11D48', // Crimson Rose
  '#FBBF24', // Warm Saffron
];

/**
 * Lightweight Falling Flower Petals
 * Renders subtle, airy marigold & rose petals drifting softly down the screen.
 */
export function FallingPetals({ count = 12 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: (i * 8.3 + (i % 3) * 4) % 98,
      delay: (i * 0.9) % 7,
      duration: 9 + (i % 5) * 2.2,
      size: 10 + (i % 4) * 3,
      sway: i % 2 === 0 ? 28 : -28,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      rotateStart: (i * 35) % 360,
    }));
  }, [count]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-20"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            y: '-8vh',
            x: 0,
            opacity: 0,
            rotate: p.rotateStart,
          }}
          animate={{
            y: '108vh',
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4, 0],
            opacity: [0, 0.72, 0.72, 0.55, 0],
            rotate: p.rotateStart + 260,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
          }}
        >
          <svg viewBox="0 0 20 26" className="w-full h-full drop-shadow-xs">
            <path
              d="M10 1 C16 6 19 14 14 22 C11 25 9 25 6 22 C1 14 4 6 10 1 Z"
              fill={p.color}
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
