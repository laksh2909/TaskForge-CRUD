import { useContext } from 'react';
import DotField from './DotField';
import { DarkModeContext } from '../context/DarkModeContext';

export default function AnimatedBackground() {
  const { isDarkMode } = useContext(DarkModeContext);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          isDarkMode ? 'bg-[#020617]' : 'bg-[#f8fafc]'
        }`}
      />
      <div className="absolute inset-0 opacity-90">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom={isDarkMode ? 'rgba(34, 211, 238, 0.42)' : 'rgba(168, 85, 247, 0.34)'}
          gradientTo={isDarkMode ? 'rgba(168, 85, 247, 0.28)' : 'rgba(180, 151, 207, 0.24)'}
          glowColor={isDarkMode ? '#020617' : '#120F17'}
        />
      </div>
    </div>
  );
}