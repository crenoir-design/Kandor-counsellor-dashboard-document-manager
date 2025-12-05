/**
 * Style Theme Configurations
 * 
 * New system with separate light/dark modes and visual effects.
 * Uses purple and orange as primary brand colors across all themes.
 */

import { StyleTheme, ColorMode, EffectStyle } from '../types/styles';

/**
 * Generate a complete theme based on mode and effect
 */
export function generateTheme(mode: ColorMode, effect: EffectStyle): StyleTheme {
  const isLight = mode === 'light';
  
  // Base colors for light mode
  const lightBase = {
    bgPrimary: 'bg-transparent',
    bgSecondary: 'bg-white/90',
    bgTertiary: 'bg-gray-50/90',
    bgHover: 'hover:bg-gray-50/90',
    borderDefault: 'border-gray-200',
    borderHover: 'hover:border-purple-400',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-600',
    textMuted: 'text-gray-500',
    textAccent: 'text-purple-600',
  };
  
  // Base colors for dark mode
  const darkBase = {
    bgPrimary: 'bg-[#0f0f1a]',
    bgSecondary: 'bg-[#1a1a2e]',
    bgTertiary: 'bg-[#16162a]',
    bgHover: 'hover:bg-[#252540]',
    borderDefault: 'border-gray-800',
    borderHover: 'hover:border-purple-500',
    textPrimary: 'text-white',
    textSecondary: 'text-gray-400',
    textMuted: 'text-gray-500',
    textAccent: 'text-purple-400',
  };
  
  const base = isLight ? lightBase : darkBase;
  
  // Common brand colors (purple #573B76 and orange)
  const brandColors = {
    accentPurple: 'bg-[#573B76]',
    accentPurpleHover: 'hover:bg-[#6B4A8F]',
    accentOrange: 'bg-[#FF8C42]',
    accentOrangeHover: 'hover:bg-[#FF9D5C]',
    accentPrimary: 'bg-[#573B76]',
    accentHover: 'hover:bg-[#6B4A8F]',
    accentText: 'text-white',
  };
  
  // Status colors with good contrast
  const statusColors = isLight ? {
    statusSuccess: 'bg-emerald-600',
    statusSuccessText: 'text-white',
    statusWarning: 'bg-amber-500',
    statusWarningText: 'text-gray-900',
    statusError: 'bg-rose-600',
    statusErrorText: 'text-white',
    statusInfo: 'bg-blue-600',
    statusInfoText: 'text-white',
  } : {
    statusSuccess: 'bg-emerald-500',
    statusSuccessText: 'text-white',
    statusWarning: 'bg-amber-500',
    statusWarningText: 'text-gray-900',
    statusError: 'bg-rose-500',
    statusErrorText: 'text-white',
    statusInfo: 'bg-blue-500',
    statusInfoText: 'text-white',
  };
  
  // Softer shadow system - less harsh, more subtle
  const shadowSystem = {
    card: isLight ? 'shadow-sm' : 'shadow-sm shadow-black/10',
    button: '',
    modal: isLight ? 'shadow-xl shadow-black/5' : 'shadow-xl shadow-black/30',
    hover: isLight ? 'hover:shadow-md hover:shadow-black/5' : 'hover:shadow-md hover:shadow-purple-500/10',
  };
  
  // Apply effect-specific modifications
  let theme: StyleTheme = {
    id: `${mode}-${effect}`,
    name: `${mode === 'light' ? 'Light' : 'Dark'} ${effect === 'default' ? '' : effect.charAt(0).toUpperCase() + effect.slice(1)}`.trim(),
    description: getEffectDescription(effect, mode),
    mode,
    effect,
    ...base,
    ...brandColors,
    ...statusColors,
    borderRadius: {
      card: 'rounded-xl',
      button: 'rounded-lg',
      input: 'rounded-lg',
    },
    shadow: shadowSystem,
  };
  
  // Modify theme based on effect
  switch (effect) {
    case 'glass':
      if (isLight) {
        // Custom glass light mode with purple tint (#573B76)
        theme = {
          ...theme,
          // Make background transparent to show background effects
          bgPrimary: 'bg-transparent',
          bgSecondary: 'bg-gradient-to-br from-[#FCFBFD]/90 to-[#F8F6FA]/90', // Semi-transparent with purple hint
          bgTertiary: 'bg-gradient-to-br from-[#F9F7FB]/80 to-[#F3F0F7]/80', // More transparent
          bgHover: 'hover:bg-gradient-to-br hover:from-[#E8E3EF]/90 hover:to-[#DED7E8]/90',
          
          // Button colors use full purple
          accentPrimary: 'bg-[#573B76]',
          accentHover: 'hover:bg-[#6B4A8F]',
          accentText: 'text-white',
          
          // Text colors - subtle purple tints
          textPrimary: 'text-[#2D2838]',
          textSecondary: 'text-[#7A6B8F]',
          textMuted: 'text-[#A39BB0]',
          textAccent: 'text-[#8B7BA3]', // Lighter purple for icons
          
          // Borders with purple tint
          borderDefault: 'border-[#D4CDE0]',
          borderHover: 'hover:border-[#B8AEC9]',
          
          // Glass effects
          backdropBlur: 'backdrop-blur-xl',
          backdropSaturate: 'backdrop-saturate-150',
          
          borderRadius: {
            card: 'rounded-2xl',
            button: 'rounded-xl',
            input: 'rounded-xl',
          },
          
          // Enhanced shadows for better card separation
          shadow: {
            card: 'shadow-[0_8px_30px_rgba(87,59,118,0.12)]',
            button: 'shadow-[0_4px_12px_rgba(87,59,118,0.15)]',
            modal: 'shadow-[0_20px_60px_rgba(87,59,118,0.20)]',
            hover: 'hover:shadow-[0_12px_40px_rgba(87,59,118,0.18)]',
          },
          
          // Pastel status colors
          statusSuccess: 'bg-emerald-100',
          statusSuccessText: 'text-emerald-700',
          statusWarning: 'bg-amber-100',
          statusWarningText: 'text-amber-700',
          statusError: 'bg-rose-100',
          statusErrorText: 'text-rose-700',
          statusInfo: 'bg-blue-100',
          statusInfoText: 'text-blue-700',
        };
      } else {
        // Dark mode glass - transparent to show background
        theme = {
          ...theme,
          bgPrimary: 'bg-transparent',
          bgSecondary: 'bg-white/10',
          bgTertiary: 'bg-white/5',
          bgHover: 'hover:bg-white/15',
          backdropBlur: 'backdrop-blur-xl',
          backdropSaturate: 'backdrop-saturate-150',
          borderDefault: 'border-white/10',
          borderRadius: {
            card: 'rounded-2xl',
            button: 'rounded-xl',
            input: 'rounded-xl',
          },
          shadow: {
            card: 'shadow-lg shadow-black/20',
            button: 'shadow-md shadow-black/10',
            modal: 'shadow-2xl shadow-black/40',
            hover: 'hover:shadow-xl hover:shadow-purple-500/20',
          },
        };
      }
      break;
      
    case 'neomorphic':
      theme = {
        ...theme,
        bgPrimary: isLight ? 'bg-gray-100' : 'bg-[#1a1a2e]',
        bgSecondary: isLight ? 'bg-gray-100' : 'bg-[#1a1a2e]',
        bgTertiary: isLight ? 'bg-gray-100' : 'bg-[#1a1a2e]',
        bgHover: isLight ? 'hover:bg-gray-50' : 'hover:bg-[#252540]',
        borderDefault: isLight ? 'border-transparent' : 'border-transparent',
        borderRadius: {
          card: 'rounded-2xl',
          button: 'rounded-2xl',
          input: 'rounded-2xl',
        },
        shadow: {
          card: isLight 
            ? 'shadow-[6px_6px_12px_#d1d1d1,-6px_-6px_12px_#ffffff]'
            : 'shadow-[6px_6px_12px_#0a0a12,-6px_-6px_12px_#2a2a44]',
          button: isLight
            ? 'shadow-[3px_3px_6px_#d1d1d1,-3px_-3px_6px_#ffffff]'
            : 'shadow-[3px_3px_6px_#0a0a12,-3px_-3px_6px_#2a2a44]',
          modal: isLight ? 'shadow-2xl' : 'shadow-2xl shadow-black/50',
          hover: isLight
            ? 'hover:shadow-[inset_3px_3px_6px_#d1d1d1,inset_-3px_-3px_6px_#ffffff]'
            : 'hover:shadow-[inset_3px_3px_6px_#0a0a12,inset_-3px_-3px_6px_#2a2a44]',
        },
      };
      break;
      
    case 'flat':
      theme = {
        ...theme,
        borderRadius: {
          card: 'rounded-lg',
          button: 'rounded-md',
          input: 'rounded-md',
        },
        shadow: {
          card: '',
          button: '',
          modal: isLight ? 'shadow-lg shadow-black/5' : 'shadow-lg shadow-black/30',
          hover: '',
        },
        borderDefault: isLight ? 'border-gray-300' : 'border-gray-700',
      };
      break;
      
    case 'gradient':
      theme = {
        ...theme,
        bgPrimary: isLight 
          ? 'bg-gradient-to-br from-purple-50 via-orange-50 to-pink-50'
          : 'bg-gradient-to-br from-purple-950 via-gray-900 to-orange-950',
        bgSecondary: isLight ? 'bg-white/80' : 'bg-gray-900/80',
        bgTertiary: isLight ? 'bg-white/60' : 'bg-gray-900/60',
        borderRadius: {
          card: 'rounded-3xl',
          button: 'rounded-2xl',
          input: 'rounded-2xl',
        },
        shadow: {
          card: isLight ? 'shadow-lg shadow-purple-100/40' : 'shadow-lg shadow-black/20',
          button: isLight ? 'shadow-md shadow-purple-200/40' : 'shadow-md shadow-purple-500/10',
          modal: isLight ? 'shadow-2xl shadow-purple-300/40' : 'shadow-2xl shadow-black/40',
          hover: isLight ? 'hover:shadow-xl hover:shadow-purple-200/50' : 'hover:shadow-xl hover:shadow-purple-500/20',
        },
        gradient: isLight
          ? 'bg-gradient-to-r from-purple-500 to-orange-500'
          : 'bg-gradient-to-r from-purple-600 to-orange-600',
        glow: isLight ? 'shadow-lg shadow-purple-200' : 'shadow-[0_0_30px_rgba(168,85,247,0.4)]',
      };
      break;
      
    default: // 'default'
      // Use base theme as-is
      break;
  }
  
  return theme;
}

function getEffectDescription(effect: EffectStyle, mode: ColorMode): string {
  const modeText = mode === 'light' ? 'Light' : 'Dark';
  switch (effect) {
    case 'glass':
      return `${modeText} theme with frosted glass transparency`;
    case 'neomorphic':
      return `${modeText} theme with soft 3D depth effects`;
    case 'flat':
      return `${modeText} theme with minimal flat design`;
    case 'gradient':
      return `${modeText} theme with smooth gradients`;
    default:
      return `${modeText} theme with classic styling`;
  }
}

/**
 * Get style theme by mode and effect
 */
export function getStyleTheme(mode: ColorMode, effect: EffectStyle): StyleTheme {
  return generateTheme(mode, effect);
}