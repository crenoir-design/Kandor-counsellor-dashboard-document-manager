/**
 * WaveGradientBackground Component
 * 
 * Creates an animated wave-like gradient background with smooth,
 * flowing movements that create a calming, dynamic effect.
 */

import { useStyleContext } from '../StyleProvider';
import { motion } from 'motion/react';

export default function WaveGradientBackground() {
  const { mode } = useStyleContext();
  const isLight = mode === 'light';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base background */}
      <div 
        className={`absolute inset-0 ${
          isLight 
            ? 'bg-white'
            : 'bg-gray-950'
        }`}
      />
      
      {/* Animated wave layers */}
      <div className="absolute inset-0">
        {/* First wave layer */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'linear-gradient(130deg, rgba(147, 51, 234, 0.15) 0%, transparent 50%, rgba(249, 115, 22, 0.15) 100%)'
              : 'linear-gradient(130deg, rgba(147, 51, 234, 0.2) 0%, transparent 50%, rgba(249, 115, 22, 0.2) 100%)',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Second wave layer */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'linear-gradient(230deg, rgba(249, 115, 22, 0.15) 0%, transparent 50%, rgba(147, 51, 234, 0.15) 100%)'
              : 'linear-gradient(230deg, rgba(249, 115, 22, 0.2) 0%, transparent 50%, rgba(147, 51, 234, 0.2) 100%)',
          }}
          animate={{
            backgroundPosition: ['100% 100%', '0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Third wave layer - adds depth */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)'
              : 'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Floating gradient orbs */}
        <motion.div
          className={`absolute w-[400px] h-[400px] rounded-full ${
            isLight ? 'bg-purple-300/20' : 'bg-purple-600/15'
          }`}
          style={{
            filter: 'blur(80px)',
            top: '20%',
            left: '10%',
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 50, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className={`absolute w-[400px] h-[400px] rounded-full ${
            isLight ? 'bg-orange-300/20' : 'bg-orange-600/15'
          }`}
          style={{
            filter: 'blur(80px)',
            bottom: '20%',
            right: '10%',
          }}
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  );
}
