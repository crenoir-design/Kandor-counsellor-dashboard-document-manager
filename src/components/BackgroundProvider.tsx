/**
 * BackgroundProvider Component
 * 
 * Context provider for managing background visual styles independently.
 * Supports multiple animated and static background options.
 * 
 * @features
 * - Independent background style management
 * - Multiple background options (animated blobs, grain, particles, etc.)
 * - Persistent preferences via localStorage
 * 
 * @usage
 * ```tsx
 * <BackgroundProvider>
 *   <App />
 * </BackgroundProvider>
 * ```
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type BackgroundStyle = 
  | 'animated-blobs' 
  | 'grainy-static' 
  | 'particle-float'
  | 'wave-gradient'
  | 'minimal'
  | 'none';

interface BackgroundContextType {
  backgroundStyle: BackgroundStyle;
  setBackgroundStyle: (style: BackgroundStyle) => void;
}

const BackgroundContext = createContext<BackgroundContextType | undefined>(undefined);

interface BackgroundProviderProps {
  children: ReactNode;
}

export function BackgroundProvider({ children }: BackgroundProviderProps) {
  const [backgroundStyle, setBackgroundStyleState] = useState<BackgroundStyle>('animated-blobs');

  // Load saved preference from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('background-style') as BackgroundStyle;
    if (saved && ['animated-blobs', 'grainy-static', 'particle-float', 'wave-gradient', 'minimal', 'none'].includes(saved)) {
      setBackgroundStyleState(saved);
    }
  }, []);

  const setBackgroundStyle = (style: BackgroundStyle) => {
    setBackgroundStyleState(style);
    localStorage.setItem('background-style', style);
  };

  return (
    <BackgroundContext.Provider value={{ backgroundStyle, setBackgroundStyle }}>
      {children}
    </BackgroundContext.Provider>
  );
}

/**
 * Hook to access background context
 */
export function useBackground(): BackgroundContextType {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error('useBackground must be used within a BackgroundProvider');
  }
  return context;
}
