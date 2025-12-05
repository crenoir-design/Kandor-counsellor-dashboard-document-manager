/**
 * StyleProvider Component
 * 
 * Context provider for managing application-wide visual styling.
 * Supports separate mode (light/dark) and effect (visual treatment) controls.
 * 
 * @features
 * - Separate light/dark mode toggle
 * - Visual effect selection (default, glass, neomorphic, flat, gradient)
 * - Persistent preferences via localStorage
 * - Automatic theme generation based on mode + effect
 * 
 * @usage
 * ```tsx
 * <StyleProvider>
 *   <App />
 * </StyleProvider>
 * ```
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { StyleTheme, StyleContextType, ColorMode, EffectStyle } from '../types/styles';
import { getStyleTheme } from '../config/styleThemes';

const StyleContext = createContext<StyleContextType | undefined>(undefined);

interface StyleProviderProps {
  children: ReactNode;
}

export function StyleProvider({ children }: StyleProviderProps) {
  const [mode, setModeState] = useState<ColorMode>('dark');
  const [effect, setEffectState] = useState<EffectStyle>('default');
  const [theme, setTheme] = useState<StyleTheme>(getStyleTheme('dark', 'default'));

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('style-mode') as ColorMode;
    const savedEffect = localStorage.getItem('style-effect') as EffectStyle;
    
    if (savedMode && (savedMode === 'light' || savedMode === 'dark')) {
      setModeState(savedMode);
    }
    
    if (savedEffect && ['default', 'glass', 'neomorphic', 'flat', 'gradient'].includes(savedEffect)) {
      setEffectState(savedEffect);
    }
  }, []);

  // Update theme whenever mode or effect changes
  useEffect(() => {
    const newTheme = getStyleTheme(mode, effect);
    setTheme(newTheme);
  }, [mode, effect]);

  const setMode = (newMode: ColorMode) => {
    setModeState(newMode);
    localStorage.setItem('style-mode', newMode);
  };

  const setEffect = (newEffect: EffectStyle) => {
    setEffectState(newEffect);
    localStorage.setItem('style-effect', newEffect);
  };

  return (
    <StyleContext.Provider value={{ mode, effect, theme, setMode, setEffect }}>
      {children}
    </StyleContext.Provider>
  );
}

/**
 * Hook to access style context
 */
export function useStyleContext(): StyleContextType {
  const context = useContext(StyleContext);
  if (!context) {
    throw new Error('useStyleContext must be used within a StyleProvider');
  }
  return context;
}

/**
 * Hook to access current theme
 */
export function useStyle(): StyleTheme {
  const { theme } = useStyleContext();
  return theme;
}
