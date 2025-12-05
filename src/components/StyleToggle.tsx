/**
 * StyleToggle Component
 * 
 * Modern style controls with separate mode and effect toggles.
 * 
 * @features
 * - Light/Dark mode toggle (left side)
 * - Visual effect selector (right side)
 * - Purple and orange brand colors
 * - Smooth transitions
 * - Persistent selection
 */

import { Sun, Moon, Sparkles, Box, Minus, Waves, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useStyleContext, useStyle } from './StyleProvider';
import { EffectStyle } from '../types/styles';

interface EffectOption {
  id: EffectStyle;
  name: string;
  icon: React.ReactNode;
  description: string;
}

const effectOptions: EffectOption[] = [
  {
    id: 'default',
    name: 'Default',
    icon: <Layers className="w-4 h-4" />,
    description: 'Classic clean design'
  },
  {
    id: 'glass',
    name: 'Glass',
    icon: <Sparkles className="w-4 h-4" />,
    description: 'Frosted glass transparency'
  },
  {
    id: 'neomorphic',
    name: 'Neomorphic',
    icon: <Box className="w-4 h-4" />,
    description: 'Soft 3D depth effects'
  },
  {
    id: 'flat',
    name: 'Flat',
    icon: <Minus className="w-4 h-4" />,
    description: 'Minimal flat design'
  },
  {
    id: 'gradient',
    name: 'Gradient',
    icon: <Waves className="w-4 h-4" />,
    description: 'Smooth color gradients'
  }
];

export default function StyleToggle() {
  const { mode, effect, setMode, setEffect } = useStyleContext();
  const style = useStyle();

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`flex items-center gap-3`}
      >
        {/* Mode Toggle (Light/Dark) */}
        <div 
          className={`${style.bgSecondary} ${style.borderRadius.button} border ${style.borderDefault} ${style.shadow.button} p-1.5 flex items-center gap-1`}
          style={{
            backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
          }}
        >
          <button
            onClick={() => setMode('light')}
            className={`
              relative px-3 py-2 ${style.borderRadius.button} 
              text-xs transition-all duration-200
              flex items-center gap-2
              ${mode === 'light'
                ? 'bg-amber-400 text-gray-900 shadow-sm' 
                : `${style.textSecondary} ${style.bgHover}`
              }
              hover:scale-105 active:scale-95
            `}
            title="Light mode"
            aria-label="Switch to light mode"
            aria-pressed={mode === 'light'}
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">Light</span>
          </button>
          
          <button
            onClick={() => setMode('dark')}
            className={`
              relative px-3 py-2 ${style.borderRadius.button} 
              text-xs transition-all duration-200
              flex items-center gap-2
              ${mode === 'dark'
                ? 'bg-[#573B76] text-white shadow-sm' 
                : `${style.textSecondary} ${style.bgHover}`
              }
              hover:scale-105 active:scale-95
            `}
            title="Dark mode"
            aria-label="Switch to dark mode"
            aria-pressed={mode === 'dark'}
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">Dark</span>
          </button>
        </div>

        {/* Divider */}
        <div className={`h-8 w-px ${style.borderDefault} border-l`} />

        {/* Effect Selector */}
        <div 
          className={`${style.bgSecondary} ${style.borderRadius.button} border ${style.borderDefault} ${style.shadow.button} p-1.5 flex items-center gap-1`}
          style={{
            backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
          }}
        >
          <div className={`px-2 py-1.5 ${style.textSecondary} text-xs hidden lg:flex items-center gap-2`}>
            <Sparkles className="w-4 h-4" />
            <span>Effect:</span>
          </div>

          {effectOptions.map((option) => {
            const isActive = effect === option.id;
            
            return (
              <button
                key={option.id}
                onClick={() => setEffect(option.id)}
                className={`
                  relative px-3 py-2 ${style.borderRadius.button} 
                  text-xs transition-all duration-200
                  flex items-center gap-1.5
                  ${isActive 
                    ? 'bg-[#573B76] text-white shadow-md' 
                    : `${style.textSecondary} ${style.bgHover}`
                  }
                  hover:scale-105 active:scale-95
                `}
                title={option.description}
                aria-label={`Switch to ${option.name} effect`}
                aria-pressed={isActive}
              >
                {option.icon}
                <span className="hidden md:inline">{option.name}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Description */}
      <div className={`
        mt-2 text-center text-xs ${style.textSecondary}
        hidden sm:block
      `}>
        {effectOptions.find(opt => opt.id === effect)?.description}
      </div>
    </div>
  );
}