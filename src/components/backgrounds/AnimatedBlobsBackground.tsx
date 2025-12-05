/**
 * AnimatedBlobsBackground Component
 * 
 * Creates an aesthetic animated background with colored blobs that move naturally
 * throughout the backdrop. Uses purple and orange brand colors with smooth,
 * organic movement patterns.
 */

import { useStyleContext } from '../StyleProvider';
import { motion } from 'motion/react';

export default function AnimatedBlobsBackground() {
  const { mode } = useStyleContext();
  const isLight = mode === 'light';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Solid base layer - 100% opacity */}
      <div 
        className={`absolute inset-0 ${
          isLight 
            ? 'bg-[#FAFAFA]'
            : 'bg-gray-950'
        }`}
      />
      
      {/* Animated blobs */}
      <div className="absolute inset-0">
        {/* Large purple blob - floats around top-left area */}
        <motion.div
          className={`absolute w-[500px] h-[500px] rounded-full`}
          style={{
            background: isLight ? 'rgba(87, 59, 118, 0.15)' : 'rgba(87, 59, 118, 0.3)',
            filter: 'blur(80px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
          }}
          animate={{
            x: ['-10%', '5%', '-15%', '-10%'],
            y: ['-10%', '10%', '5%', '-10%'],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Large orange blob - floats around top-right area */}
        <motion.div
          className={`absolute w-[500px] h-[500px] rounded-full`}
          style={{
            background: isLight ? 'rgba(255, 140, 66, 0.15)' : 'rgba(255, 140, 66, 0.3)',
            filter: 'blur(80px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            right: '-10%',
            top: '-10%',
          }}
          animate={{
            x: [0, '-10%', '5%', 0],
            y: [0, '15%', '-5%', 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Medium purple blob - middle area */}
        <motion.div
          className={`absolute w-[400px] h-[400px] rounded-full`}
          style={{
            background: isLight ? 'rgba(87, 59, 118, 0.12)' : 'rgba(87, 59, 118, 0.25)',
            filter: 'blur(70px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            left: '30%',
            top: '40%',
          }}
          animate={{
            x: [0, '20%', '-10%', 0],
            y: [0, '-15%', '10%', 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Medium orange blob - middle-right area */}
        <motion.div
          className={`absolute w-[400px] h-[400px] rounded-full`}
          style={{
            background: isLight ? 'rgba(255, 140, 66, 0.12)' : 'rgba(255, 140, 66, 0.25)',
            filter: 'blur(70px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            right: '20%',
            top: '50%',
          }}
          animate={{
            x: [0, '-15%', '10%', 0],
            y: [0, '10%', '-20%', 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Small purple blob - bottom area */}
        <motion.div
          className={`absolute w-[350px] h-[350px] rounded-full`}
          style={{
            background: isLight ? 'rgba(87, 59, 118, 0.10)' : 'rgba(87, 59, 118, 0.2)',
            filter: 'blur(60px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            left: '10%',
            bottom: '10%',
          }}
          animate={{
            x: [0, '25%', '-5%', 0],
            y: [0, '-10%', '5%', 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Small orange blob - bottom-right */}
        <motion.div
          className={`absolute w-[300px] h-[300px] rounded-full`}
          style={{
            background: isLight ? 'rgba(255, 140, 66, 0.10)' : 'rgba(255, 140, 66, 0.2)',
            filter: 'blur(60px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            right: '15%',
            bottom: '15%',
          }}
          animate={{
            x: [0, '-20%', '10%', 0],
            y: [0, '8%', '-12%', 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Tiny accent blob - adds movement variety */}
        <motion.div
          className={`absolute w-[250px] h-[250px] rounded-full`}
          style={{
            background: isLight ? 'rgba(203, 108, 230, 0.08)' : 'rgba(203, 108, 230, 0.15)',
            filter: 'blur(50px)',
            mixBlendMode: isLight ? 'multiply' : 'screen',
            left: '50%',
            top: '30%',
          }}
          animate={{
            x: [0, '15%', '-20%', 0],
            y: [0, '20%', '-10%', 0],
            scale: [1, 0.85, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  );
}
