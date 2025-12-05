/**
 * CursorEffectsProvider
 * 
 * Context provider for managing cursor effect settings
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type CursorEffectType = 'none' | 'border' | 'gradient' | 'both';

interface CursorEffectsContextType {
  effectType: CursorEffectType;
  setEffectType: (type: CursorEffectType) => void;
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
}

const CursorEffectsContext = createContext<CursorEffectsContextType | undefined>(undefined);

interface CursorEffectsProviderProps {
  children: ReactNode;
}

export function CursorEffectsProvider({ children }: CursorEffectsProviderProps) {
  const [effectType, setEffectTypeState] = useState<CursorEffectType>('both');
  const [enabled, setEnabledState] = useState(true);

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedType = localStorage.getItem('cursor-effect-type') as CursorEffectType;
    const savedEnabled = localStorage.getItem('cursor-effects-enabled');
    
    if (savedType && ['none', 'border', 'gradient', 'both'].includes(savedType)) {
      setEffectTypeState(savedType);
    }
    
    if (savedEnabled !== null) {
      setEnabledState(savedEnabled === 'true');
    }
  }, []);

  const setEffectType = (type: CursorEffectType) => {
    setEffectTypeState(type);
    localStorage.setItem('cursor-effect-type', type);
  };

  const setEnabled = (isEnabled: boolean) => {
    setEnabledState(isEnabled);
    localStorage.setItem('cursor-effects-enabled', String(isEnabled));
  };

  return (
    <CursorEffectsContext.Provider value={{ effectType, setEffectType, enabled, setEnabled }}>
      {children}
    </CursorEffectsContext.Provider>
  );
}

export function useCursorEffects(): CursorEffectsContextType {
  const context = useContext(CursorEffectsContext);
  if (!context) {
    throw new Error('useCursorEffects must be used within a CursorEffectsProvider');
  }
  return context;
}
