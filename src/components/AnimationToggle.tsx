import { RotateCw, PauseCircle } from 'lucide-react';

interface AnimationToggleProps {
  animationsEnabled: boolean;
  onToggle: () => void;
  prefersReducedMotion: boolean;
}

export function AnimationToggle({ animationsEnabled, onToggle, prefersReducedMotion }: AnimationToggleProps) {
  return (
    <button
      onClick={onToggle}
      disabled={prefersReducedMotion}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-3 md:px-4 py-2 md:py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
      title={prefersReducedMotion ? 'Animations disabled by system preferences' : animationsEnabled ? 'Disable animations' : 'Enable animations'}
      aria-label="Toggle animations"
    >
      {animationsEnabled ? (
        <>
          <RotateCw className="w-4 h-4 md:w-5 md:h-5 text-blue-600 animate-spin" />
          <span className="text-xs md:text-sm font-semibold text-gray-700 hidden sm:inline">Animations On</span>
        </>
      ) : (
        <>
          <PauseCircle className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
          <span className="text-xs md:text-sm font-semibold text-gray-700 hidden sm:inline">Animations Off</span>
        </>
      )}
    </button>
  );
}
