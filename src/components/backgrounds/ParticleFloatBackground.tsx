/**
 * ParticleFloatBackground Component
 * 
 * Creates a background with floating particles that drift smoothly
 * across the screen, creating a dynamic yet subtle effect.
 */

import { useStyleContext } from '../StyleProvider';
import { motion } from 'motion/react';

export default function ParticleFloatBackground() {
  const { mode } = useStyleContext();
  const isLight = mode === 'light';

  // Generate particle configurations
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 100 + 50, // 50-150px
    x: Math.random() * 100, // 0-100%
    y: Math.random() * 100, // 0-100%
    duration: Math.random() * 20 + 30, // 30-50s
    delay: Math.random() * 10, // 0-10s
    color: i % 3 === 0 ? 'purple' : i % 3 === 1 ? 'orange' : 'pink',
  }));

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base background */}
      <div 
        className={`absolute inset-0 ${
          isLight 
            ? 'bg-gradient-to-br from-gray-50 via-purple-50/30 to-orange-50/30'
            : 'bg-gradient-to-br from-gray-950 via-purple-950/20 to-orange-950/20'
        }`}
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => {
          const colorClass = 
            particle.color === 'purple' 
              ? isLight ? 'bg-purple-400/30' : 'bg-purple-500/20'
              : particle.color === 'orange'
              ? isLight ? 'bg-orange-400/30' : 'bg-orange-500/20'
              : isLight ? 'bg-pink-400/30' : 'bg-pink-500/20';

          return (
            <motion.div
              key={particle.id}
              className={`absolute rounded-full ${colorClass}`}
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                filter: 'blur(40px)',
              }}
              animate={{
                x: [0, Math.random() * 200 - 100, Math.random() * 200 - 100, 0],
                y: [0, Math.random() * 200 - 100, Math.random() * 200 - 100, 0],
                scale: [1, 1.2, 0.8, 1],
                opacity: [0.3, 0.6, 0.3, 0.3],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
