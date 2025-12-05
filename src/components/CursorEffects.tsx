/**
 * CursorEffects Component
 * 
 * Provides cursor-responsive micro-interactions:
 * - Animated borders that respond to cursor position
 * - Gradient effects that follow the cursor
 * - Smooth animations and transitions
 */

import { useState, useEffect, useRef } from 'react';

interface CursorEffectsProps {
  children: React.ReactNode;
  className?: string;
  enabled?: boolean;
  effectType?: 'border' | 'gradient' | 'both';
}

export function CursorEffects({ 
  children, 
  className = '', 
  enabled = true,
  effectType = 'both'
}: CursorEffectsProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setMousePosition({ x, y });
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseenter', () => setIsHovering(true));
      card.addEventListener('mouseleave', () => setIsHovering(false));
    }

    return () => {
      if (card) {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseenter', () => setIsHovering(true));
        card.removeEventListener('mouseleave', () => setIsHovering(false));
      }
    };
  }, [enabled]);

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  const showBorder = effectType === 'border' || effectType === 'both';
  const showGradient = effectType === 'gradient' || effectType === 'both';

  return (
    <div 
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        background: showGradient && isHovering
          ? `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(87, 59, 118, 0.15), rgba(87, 59, 118, 0.08) 40%, transparent 70%)`
          : undefined,
        transition: 'background 0.2s ease',
      }}
    >
      {/* Animated border that follows cursor */}
      {showBorder && isHovering && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-200"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(87, 59, 118, 0.8), rgba(255, 140, 66, 0.6) 30%, rgba(87, 59, 118, 0.4) 50%, transparent 70%)`,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '2px',
          }}
        />
      )}
      
      {children}
    </div>
  );
}

/**
 * Hook for cursor-aware animations
 */
export function useCursorPosition(elementRef: React.RefObject<HTMLElement>) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setPosition({ x, y });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [elementRef]);

  return { position, isHovering };
}