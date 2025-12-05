/**
 * GrainyStaticBackground Component
 * 
 * Creates a static background with a subtle grain/noise effect
 * for a textured, sophisticated look.
 */

import { useStyleContext } from '../StyleProvider';

export default function GrainyStaticBackground() {
  const { mode } = useStyleContext();
  const isLight = mode === 'light';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div 
        className={`absolute inset-0 ${
          isLight 
            ? 'bg-gradient-to-br from-purple-50 via-gray-50 to-orange-50'
            : 'bg-gradient-to-br from-purple-950/30 via-gray-950 to-orange-950/30'
        }`}
      />
      
      {/* Grain overlay */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* Subtle static blobs for depth */}
      <div className="absolute inset-0">
        <div 
          className={`absolute w-[600px] h-[600px] rounded-full ${
            isLight ? 'bg-purple-200/20' : 'bg-purple-600/10'
          }`}
          style={{
            filter: 'blur(100px)',
            top: '10%',
            left: '10%',
          }}
        />
        
        <div 
          className={`absolute w-[500px] h-[500px] rounded-full ${
            isLight ? 'bg-orange-200/20' : 'bg-orange-600/10'
          }`}
          style={{
            filter: 'blur(100px)',
            bottom: '10%',
            right: '10%',
          }}
        />
      </div>
    </div>
  );
}
