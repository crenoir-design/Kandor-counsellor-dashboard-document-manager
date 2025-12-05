/**
 * BackgroundRenderer Component
 * 
 * Renders the appropriate background based on the current background style selection.
 */

import { useBackground } from './BackgroundProvider';
import AnimatedBlobsBackground from './backgrounds/AnimatedBlobsBackground';
import GrainyStaticBackground from './backgrounds/GrainyStaticBackground';
import ParticleFloatBackground from './backgrounds/ParticleFloatBackground';
import WaveGradientBackground from './backgrounds/WaveGradientBackground';
import MinimalBackground from './backgrounds/MinimalBackground';

export default function BackgroundRenderer() {
  const { backgroundStyle } = useBackground();

  switch (backgroundStyle) {
    case 'animated-blobs':
      return <AnimatedBlobsBackground />;
    case 'grainy-static':
      return <GrainyStaticBackground />;
    case 'particle-float':
      return <ParticleFloatBackground />;
    case 'wave-gradient':
      return <WaveGradientBackground />;
    case 'minimal':
      return <MinimalBackground />;
    case 'none':
      return null;
    default:
      return <AnimatedBlobsBackground />;
  }
}
