/**
 * UnifiedControlBar Component
 * 
 * Centralized control bar with mode toggle, effect selector, background selector,
 * and visibility toggle. Positioned at the top center and sticky.
 */

import { useState } from 'react';
import { Sun, Moon, Sparkles, Box, Minus, Waves, Layers, Eye, EyeOff, Palette, Grid, Film, X, MousePointer2, Square, Zap, Blocks } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStyleContext, useStyle } from './StyleProvider';
import { useBackground, BackgroundStyle } from './BackgroundProvider';
import { useCursorEffects, CursorEffectType } from './CursorEffectsProvider';
import { EffectStyle } from '../types/styles';

interface UnifiedControlBarProps {
  onOpenComponents?: () => void;
  currentView?: 'home' | 'student' | 'components';
}

interface EffectOption {
  id: EffectStyle;
  name: string;
  icon: React.ReactNode;
  description: string;
}

interface BackgroundOption {
  id: BackgroundStyle;
  name: string;
  icon: React.ReactNode;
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

const backgroundOptions: BackgroundOption[] = [
  {
    id: 'animated-blobs',
    name: 'Blobs',
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: 'grainy-static',
    name: 'Grainy',
    icon: <Grid className="w-4 h-4" />,
  },
  {
    id: 'particle-float',
    name: 'Particles',
    icon: <Film className="w-4 h-4" />,
  },
  {
    id: 'wave-gradient',
    name: 'Wave',
    icon: <Waves className="w-4 h-4" />,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    icon: <Minus className="w-4 h-4" />,
  },
  {
    id: 'none',
    name: 'None',
    icon: <X className="w-4 h-4" />,
  },
];

interface CursorOption {
  id: CursorEffectType;
  name: string;
  icon: React.ReactNode;
}

const cursorOptions: CursorOption[] = [
  {
    id: 'none',
    name: 'Off',
    icon: <X className="w-3.5 h-3.5" />,
  },
  {
    id: 'border',
    name: 'Border',
    icon: <Square className="w-3.5 h-3.5" />,
  },
  {
    id: 'gradient',
    name: 'Glow',
    icon: <Zap className="w-3.5 h-3.5" />,
  },
  {
    id: 'both',
    name: 'Both',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
];

export default function UnifiedControlBar({ onOpenComponents, currentView }: UnifiedControlBarProps) {
  const { mode, effect, setMode, setEffect } = useStyleContext();
  const { backgroundStyle, setBackgroundStyle } = useBackground();
  const { effectType, setEffectType } = useCursorEffects();
  const style = useStyle();
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      <AnimatePresence mode="wait">
        {isVisible ? (
          <motion.div
            key="controls"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {/* Mode Toggle (Light/Dark) */}
            <div 
              className={`${style.bgSecondary} ${style.borderRadius.button} border ${style.borderDefault} ${style.shadow.button} p-1.5 flex items-center gap-1`}
              style={{
                backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
              }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('light')}
                className={`
                  relative px-3 py-2 ${style.borderRadius.button} 
                  text-xs transition-all duration-200
                  flex items-center gap-2
                  ${mode === 'light'
                    ? 'bg-amber-400 text-gray-900 shadow-sm' 
                    : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                  }
                `}
                title="Light mode"
                aria-label="Switch to light mode"
                aria-pressed={mode === 'light'}
              >
                <Sun className="w-4 h-4" />
                <span className="hidden sm:inline">Light</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('dark')}
                className={`
                  relative px-3 py-2 ${style.borderRadius.button} 
                  text-xs transition-all duration-200
                  flex items-center gap-2
                  ${mode === 'dark'
                    ? 'bg-[#573B76] hover:bg-[#6B4A8F] text-white shadow-sm' 
                    : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                  }
                `}
                title="Dark mode"
                aria-label="Switch to dark mode"
                aria-pressed={mode === 'dark'}
              >
                <Moon className="w-4 h-4" />
                <span className="hidden sm:inline">Dark</span>
              </motion.button>
              
              {/* Component Library Button */}
              {onOpenComponents && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onOpenComponents}
                  className={`
                    relative px-3 py-2 ${style.borderRadius.button} 
                    text-xs transition-all duration-200
                    flex items-center gap-2
                    ${currentView === 'components'
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' 
                      : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                    }
                  `}
                  title="Component Library (g+c)"
                  aria-label="Open component library"
                  aria-pressed={currentView === 'components'}
                >
                  <Blocks className="w-4 h-4" />
                  <span className="hidden sm:inline">Components</span>
                </motion.button>
              )}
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
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEffect(option.id)}
                    className={`
                      relative px-3 py-2 ${style.borderRadius.button} 
                      text-xs transition-all duration-200
                      flex items-center gap-1.5
                      ${isActive 
                        ? 'bg-[#573B76] hover:bg-[#6B4A8F] text-white shadow-md' 
                        : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                      }
                    `}
                    title={option.description}
                    aria-label={`Switch to ${option.name} effect`}
                    aria-pressed={isActive}
                  >
                    {option.icon}
                    <span className="hidden md:inline">{option.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Divider */}
            <div className={`h-8 w-px ${style.borderDefault} border-l`} />

            {/* Background Selector */}
            <div 
              className={`${style.bgSecondary} ${style.borderRadius.button} border ${style.borderDefault} ${style.shadow.button} p-1.5 flex items-center gap-1`}
              style={{
                backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
              }}
            >
              <div className={`px-2 py-1.5 ${style.textSecondary} text-xs hidden lg:flex items-center gap-2`}>
                <Palette className="w-4 h-4" />
                <span>BG:</span>
              </div>

              {backgroundOptions.map((option) => {
                const isActive = backgroundStyle === option.id;
                
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setBackgroundStyle(option.id)}
                    className={`
                      relative px-3 py-2 ${style.borderRadius.button} 
                      text-xs transition-all duration-200
                      flex items-center gap-1.5
                      ${isActive 
                        ? 'bg-orange-500 text-white shadow-md' 
                        : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                      }
                    `}
                    title={option.name}
                    aria-label={`Switch to ${option.name} background`}
                    aria-pressed={isActive}
                  >
                    {option.icon}
                    <span className="hidden xl:inline">{option.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Divider */}
            <div className={`h-8 w-px ${style.borderDefault} border-l`} />

            {/* Cursor Effects Selector */}
            <div 
              className={`${style.bgSecondary} ${style.borderRadius.button} border ${style.borderDefault} ${style.shadow.button} p-1.5 flex items-center gap-1`}
              style={{
                backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
              }}
            >
              <div className={`px-2 py-1.5 ${style.textSecondary} text-xs hidden lg:flex items-center gap-2`}>
                <MousePointer2 className="w-4 h-4" />
                <span>Cursor:</span>
              </div>

              {cursorOptions.map((option) => {
                const isActive = effectType === option.id;
                
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEffectType(option.id)}
                    className={`
                      relative px-3 py-2 ${style.borderRadius.button} 
                      text-xs transition-all duration-200
                      flex items-center gap-1.5
                      ${isActive 
                        ? 'bg-purple-600 text-white shadow-md' 
                        : `${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800`
                      }
                    `}
                    title={`Cursor effect: ${option.name}`}
                    aria-label={`Set cursor effect to ${option.name}`}
                    aria-pressed={isActive}
                  >
                    {option.icon}
                    <span className="hidden xl:inline">{option.name}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Divider */}
            <div className={`h-8 w-px ${style.borderDefault} border-l`} />

            {/* Eye Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsVisible(false)}
              className={`
                ${style.bgSecondary} ${style.borderRadius.button} 
                border ${style.borderDefault} ${style.shadow.button}
                px-3 py-2 flex items-center gap-2
                ${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800
                transition-all duration-200
              `}
              style={{
                backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
              }}
              title="Hide controls"
              aria-label="Hide controls"
            >
              <EyeOff className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">Hide</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.button
            key="eye-only"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsVisible(true)}
            className={`
              ${style.bgSecondary} ${style.borderRadius.button} 
              border ${style.borderDefault} ${style.shadow.button}
              p-3 flex items-center justify-center
              ${style.textSecondary} hover:bg-gray-100 dark:hover:bg-gray-800
              transition-all duration-200
            `}
            style={{
              backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
            }}
            title="Show controls"
            aria-label="Show controls"
          >
            <Eye className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}