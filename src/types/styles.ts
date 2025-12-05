/**
 * Style System Type Definitions
 * 
 * Defines the structure for the visual style system with separate
 * mode (light/dark) and effect (visual treatment) controls.
 */

export type ColorMode = 'light' | 'dark';
export type EffectStyle = 'default' | 'glass' | 'neomorphic' | 'flat' | 'gradient';

/**
 * Complete theme configuration
 * Combines color mode and effect style
 */
export interface StyleTheme {
  id: string;
  name: string;
  description: string;
  mode: ColorMode;
  effect: EffectStyle;
  
  // Background colors
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  bgHover: string;
  
  // Border styles
  borderDefault: string;
  borderHover: string;
  borderRadius: {
    card: string;
    button: string;
    input: string;
  };
  
  // Text colors
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textAccent: string;
  
  // Brand accent colors (purple & orange)
  accentPurple: string;
  accentPurpleHover: string;
  accentOrange: string;
  accentOrangeHover: string;
  accentPrimary: string;
  accentHover: string;
  accentText: string;
  
  // Status colors
  statusSuccess: string;
  statusSuccessText: string;
  statusWarning: string;
  statusWarningText: string;
  statusError: string;
  statusErrorText: string;
  statusInfo: string;
  statusInfoText: string;
  
  // Shadows and effects
  shadow: {
    card: string;
    button: string;
    modal: string;
    hover: string;
  };
  
  // Special effect properties
  backdropBlur?: string;
  backdropSaturate?: string;
  gradient?: string;
  glow?: string;
}

/**
 * Style context state
 */
export interface StyleContextType {
  mode: ColorMode;
  effect: EffectStyle;
  theme: StyleTheme;
  setMode: (mode: ColorMode) => void;
  setEffect: (effect: EffectStyle) => void;
}