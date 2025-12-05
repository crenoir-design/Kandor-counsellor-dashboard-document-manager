/**
 * MinimalBackground Component
 * 
 * Creates a subtle, clean background with minimal visual effects.
 * Perfect for a distraction-free, professional appearance.
 */

import { useStyleContext } from '../StyleProvider';

export default function MinimalBackground() {
  const { mode } = useStyleContext();
  const isLight = mode === 'light';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient - very subtle */}
      <div 
        className={`absolute inset-0 ${
          isLight 
            ? 'bg-gradient-to-br from-gray-50 via-purple-50/10 to-orange-50/10'
            : 'bg-gradient-to-br from-gray-950 via-purple-950/10 to-orange-950/10'
        }`}
      />
      
      {/* Single subtle accent */}
      <div 
        className={`absolute w-[800px] h-[800px] rounded-full ${
          isLight ? 'bg-purple-100/30' : 'bg-purple-900/10'
        }`}
        style={{
          filter: 'blur(120px)',
          top: '-20%',
          right: '-20%',
        }}
      />
    </div>
  );
}
