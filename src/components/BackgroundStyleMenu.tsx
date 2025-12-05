/**
 * BackgroundStyleMenu Component
 * 
 * Hamburger menu for selecting background visual styles.
 * Positioned in bottom-right corner with expandable options.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Sparkles, Film, Grid, Waves, Minus, X } from 'lucide-react';
import { useBackground, BackgroundStyle } from './BackgroundProvider';
import { useStyle } from './StyleProvider';

interface BackgroundOption {
  id: BackgroundStyle;
  name: string;
  icon: React.ReactNode;
  description: string;
}

const backgroundOptions: BackgroundOption[] = [
  {
    id: 'animated-blobs',
    name: 'Animated Blobs',
    icon: <Sparkles className="w-5 h-5" />,
    description: 'Smooth flowing colored blobs',
  },
  {
    id: 'grainy-static',
    name: 'Grainy',
    icon: <Grid className="w-5 h-5" />,
    description: 'Textured static background',
  },
  {
    id: 'particle-float',
    name: 'Particles',
    icon: <Film className="w-5 h-5" />,
    description: 'Floating particle effect',
  },
  {
    id: 'wave-gradient',
    name: 'Wave',
    icon: <Waves className="w-5 h-5" />,
    description: 'Flowing gradient waves',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    icon: <Minus className="w-5 h-5" />,
    description: 'Clean and subtle',
  },
  {
    id: 'none',
    name: 'None',
    icon: <X className="w-5 h-5" />,
    description: 'No background effects',
  },
];

export default function BackgroundStyleMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { backgroundStyle, setBackgroundStyle } = useBackground();
  const style = useStyle();

  const handleSelect = (styleId: BackgroundStyle) => {
    setBackgroundStyle(styleId);
    setIsOpen(false);
  };

  const currentOption = backgroundOptions.find(opt => opt.id === backgroundStyle);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`
              absolute bottom-20 right-0 
              ${style.bgSecondary} ${style.borderRadius.card} 
              border ${style.borderDefault} ${style.shadow.modal}
              p-3 min-w-[280px]
            `}
            style={{
              backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
            }}
          >
            {/* Header */}
            <div className={`px-3 py-2 mb-2 ${style.textPrimary} flex items-center gap-2`}>
              <Palette className="w-4 h-4" />
              <span className="text-sm">Background Style</span>
            </div>

            {/* Options */}
            <div className="space-y-1">
              {backgroundOptions.map((option) => {
                const isActive = backgroundStyle === option.id;
                
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id)}
                    className={`
                      w-full text-left px-3 py-3 
                      ${style.borderRadius.button}
                      transition-all duration-200
                      flex items-center gap-3
                      group
                      ${isActive 
                        ? 'bg-purple-600 text-white shadow-sm' 
                        : `${style.bgHover} ${style.textPrimary} hover:${style.bgTertiary}`
                      }
                    `}
                  >
                    <div className={`
                      flex-shrink-0
                      ${isActive ? 'text-white' : 'text-purple-500'}
                    `}>
                      {option.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm">{option.name}</div>
                      <div className={`text-xs ${
                        isActive ? 'text-purple-100' : style.textMuted
                      }`}>
                        {option.description}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex-shrink-0 w-2 h-2 rounded-full bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          ${style.bgSecondary} ${style.borderRadius.button}
          border ${style.borderDefault} ${style.shadow.button}
          p-4 flex items-center gap-3
          ${style.textPrimary}
          transition-all duration-200
          hover:${style.bgHover}
        `}
        style={{
          backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
        }}
        title="Change background style"
        aria-label="Background style menu"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {currentOption?.icon}
          <div className="hidden sm:block text-left">
            <div className="text-sm leading-none mb-1">Background</div>
            <div className={`text-xs ${style.textSecondary}`}>
              {currentOption?.name}
            </div>
          </div>
        </div>
        
        {/* Hamburger icon */}
        <div className="flex flex-col gap-1">
          <motion.div
            className={`w-4 h-0.5 ${isOpen ? 'bg-purple-500' : style.borderDefault} rounded transition-colors`}
            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0 }}
          />
          <motion.div
            className={`w-4 h-0.5 ${isOpen ? 'bg-purple-500' : style.borderDefault} rounded transition-colors`}
            animate={{ opacity: isOpen ? 0 : 1 }}
          />
          <motion.div
            className={`w-4 h-0.5 ${isOpen ? 'bg-purple-500' : style.borderDefault} rounded transition-colors`}
            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0 }}
          />
        </div>
      </motion.button>
    </div>
  );
}
