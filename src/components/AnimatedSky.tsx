import { useMemo } from 'react';

interface Cloud {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: 'small' | 'medium' | 'large';
  layer: number;
}

interface Kite {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  colors: string[];
  shape: 'diamond' | 'hexagon' | 'delta';
  scale: number;
  tailLength: number;
}

export function AnimatedSky() {
  const clouds: Cloud[] = useMemo(() => [
    { id: 1, left: -10, top: 10, delay: 0, duration: 45, size: 'large', layer: 3 },
    { id: 2, left: 15, top: 5, delay: 8, duration: 55, size: 'medium', layer: 2 },
    { id: 3, left: 35, top: 15, delay: 15, duration: 50, size: 'small', layer: 1 },
    { id: 4, left: 50, top: 20, delay: 22, duration: 60, size: 'large', layer: 3 },
    { id: 5, left: 70, top: 8, delay: 30, duration: 52, size: 'medium', layer: 2 },
    { id: 6, left: 85, top: 18, delay: 38, duration: 48, size: 'small', layer: 1 },
    { id: 7, left: -5, top: 35, delay: 5, duration: 58, size: 'medium', layer: 2 },
    { id: 8, left: 25, top: 40, delay: 12, duration: 54, size: 'large', layer: 3 },
    { id: 9, left: 60, top: 45, delay: 25, duration: 56, size: 'small', layer: 1 },
  ], []);

  const kites: Kite[] = useMemo(() => [
    { id: 1, left: 15, top: 12, delay: 0, duration: 18, colors: ['#ef4444', '#dc2626', '#991b1b'], shape: 'diamond', scale: 1.2, tailLength: 4 },
    { id: 2, left: 28, top: 25, delay: 3, duration: 20, colors: ['#f97316', '#ea580c', '#c2410c'], shape: 'delta', scale: 1, tailLength: 3 },
    { id: 3, left: 45, top: 18, delay: 6, duration: 22, colors: ['#eab308', '#ca8a04', '#a16207'], shape: 'hexagon', scale: 1.1, tailLength: 5 },
    { id: 4, left: 62, top: 30, delay: 2, duration: 19, colors: ['#06b6d4', '#0891b2', '#0e7490'], shape: 'diamond', scale: 0.9, tailLength: 4 },
    { id: 5, left: 75, top: 15, delay: 8, duration: 21, colors: ['#ec4899', '#db2777', '#be185d'], shape: 'delta', scale: 1.3, tailLength: 6 },
    { id: 6, left: 10, top: 40, delay: 4, duration: 23, colors: ['#10b981', '#059669', '#047857'], shape: 'hexagon', scale: 0.85, tailLength: 3 },
    { id: 7, left: 38, top: 50, delay: 10, duration: 17, colors: ['#8b5cf6', '#7c3aed', '#6d28d9'], shape: 'diamond', scale: 1.15, tailLength: 5 },
    { id: 8, left: 55, top: 55, delay: 7, duration: 24, colors: ['#f59e0b', '#d97706', '#b45309'], shape: 'delta', scale: 1.05, tailLength: 4 },
    { id: 9, left: 82, top: 45, delay: 12, duration: 20, colors: ['#3b82f6', '#2563eb', '#1d4ed8'], shape: 'hexagon', scale: 0.95, tailLength: 3 },
    { id: 10, left: 20, top: 60, delay: 5, duration: 19, colors: ['#14b8a6', '#0d9488', '#0f766e'], shape: 'diamond', scale: 1.1, tailLength: 4 },
  ], []);

  const renderKiteShape = (kite: Kite) => {
    const baseSize = 24;
    const size = baseSize * kite.scale;

    if (kite.shape === 'diamond') {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="drop-shadow-lg">
          <defs>
            <linearGradient id={`grad-${kite.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={kite.colors[0]} />
              <stop offset="50%" stopColor={kite.colors[1]} />
              <stop offset="100%" stopColor={kite.colors[2]} />
            </linearGradient>
          </defs>
          <path
            d="M12 2 L22 12 L12 22 L2 12 Z"
            fill={`url(#grad-${kite.id})`}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="0.5"
          />
          <line x1="12" y1="2" x2="12" y2="22" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
          <line x1="2" y1="12" x2="22" y2="12" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
        </svg>
      );
    } else if (kite.shape === 'hexagon') {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="drop-shadow-lg">
          <defs>
            <linearGradient id={`grad-${kite.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={kite.colors[0]} />
              <stop offset="50%" stopColor={kite.colors[1]} />
              <stop offset="100%" stopColor={kite.colors[2]} />
            </linearGradient>
          </defs>
          <path
            d="M12 2 L20 7 L20 17 L12 22 L4 17 L4 7 Z"
            fill={`url(#grad-${kite.id})`}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="0.5"
          />
        </svg>
      );
    } else {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" className="drop-shadow-lg">
          <defs>
            <linearGradient id={`grad-${kite.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={kite.colors[0]} />
              <stop offset="50%" stopColor={kite.colors[1]} />
              <stop offset="100%" stopColor={kite.colors[2]} />
            </linearGradient>
          </defs>
          <path
            d="M12 2 L22 12 L12 18 L8 12 Z"
            fill={`url(#grad-${kite.id})`}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="0.5"
          />
          <line x1="12" y1="2" x2="8" y2="12" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
          <line x1="12" y1="2" x2="22" y2="12" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
        </svg>
      );
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-[#87ceeb] via-[#b0d9f5] to-[#e0f2ff]" />

      <div className="absolute inset-0 bg-gradient-radial from-white/30 via-transparent to-transparent opacity-40" />

      <div className="absolute inset-0">
        {clouds.map((cloud) => (
          <div
            key={cloud.id}
            className="absolute animate-realistic-cloud"
            style={{
              left: `${cloud.left}%`,
              top: `${cloud.top}%`,
              animationDelay: `${cloud.delay}s`,
              animationDuration: `${cloud.duration}s`,
              transform: `scale(${cloud.layer === 3 ? 1.2 : cloud.layer === 2 ? 1 : 0.8})`,
              opacity: cloud.layer === 3 ? 0.95 : cloud.layer === 2 ? 0.85 : 0.75,
              filter: `blur(${cloud.layer === 1 ? '1px' : '0px'})`,
            }}
          >
            <svg
              viewBox="0 0 200 60"
              className={`${
                cloud.size === 'large' ? 'w-48 h-20 md:w-64 md:h-28' :
                cloud.size === 'medium' ? 'w-36 h-16 md:w-48 md:h-20' :
                'w-24 h-12 md:w-32 md:h-16'
              } drop-shadow-xl`}
            >
              <defs>
                <filter id={`cloud-shadow-${cloud.id}`}>
                  <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                  <feOffset dx="0" dy="2" result="offsetblur"/>
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.3"/>
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 25 45 Q 20 30 35 25 Q 40 15 55 18 Q 65 10 80 15 Q 95 8 110 15 Q 125 10 135 18 Q 150 15 160 25 Q 175 30 170 45 Z"
                fill="white"
                filter={`url(#cloud-shadow-${cloud.id})`}
              />
              <ellipse cx="45" cy="40" rx="18" ry="12" fill="rgba(255,255,255,0.8)" />
              <ellipse cx="100" cy="35" rx="22" ry="15" fill="rgba(255,255,255,0.9)" />
              <ellipse cx="145" cy="40" rx="16" ry="11" fill="rgba(255,255,255,0.8)" />
            </svg>
          </div>
        ))}
      </div>

      <div className="absolute inset-0">
        {kites.map((kite) => (
          <div
            key={kite.id}
            className="absolute animate-realistic-kite"
            style={{
              left: `${kite.left}%`,
              top: `${kite.top}%`,
              animationDelay: `${kite.delay}s`,
              animationDuration: `${kite.duration}s`,
              animationTimingFunction: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)',
            }}
          >
            <div className="relative kite-container">
              {renderKiteShape(kite)}

              <div className="absolute top-full left-1/2 -translate-x-1/2">
                {Array.from({ length: kite.tailLength }).map((_, i) => (
                  <div
                    key={i}
                    className="kite-tail-segment"
                    style={{
                      width: '2px',
                      height: `${12 + i * 4}px`,
                      background: `linear-gradient(to bottom, ${kite.colors[0]}, transparent)`,
                      marginTop: i === 0 ? '2px' : '0',
                      opacity: 0.7 - (i * 0.1),
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes realistic-cloud {
          0% {
            transform: translate3d(-20%, 0, 0) translateZ(0);
          }
          100% {
            transform: translate3d(120vw, 5%, 0) translateZ(0);
          }
        }

        @keyframes realistic-kite {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) translateZ(0);
          }
          25% {
            transform: translate3d(15vw, -8vh, 0) rotate(-12deg) translateZ(0);
          }
          50% {
            transform: translate3d(35vw, -4vh, 0) rotate(8deg) translateZ(0);
          }
          75% {
            transform: translate3d(55vw, -12vh, 0) rotate(-15deg) translateZ(0);
          }
          100% {
            transform: translate3d(75vw, -6vh, 0) rotate(5deg) translateZ(0);
          }
        }

        @keyframes kite-tail-wave {
          0%, 100% {
            transform: translateX(0) rotate(0deg);
          }
          25% {
            transform: translateX(-3px) rotate(-8deg);
          }
          75% {
            transform: translateX(3px) rotate(8deg);
          }
        }

        @keyframes kite-sway {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        .animate-realistic-cloud {
          animation: realistic-cloud linear infinite;
          will-change: transform;
        }

        .animate-realistic-kite {
          animation: realistic-kite ease-in-out infinite;
          will-change: transform;
        }

        .kite-container {
          animation: kite-sway 3s ease-in-out infinite;
          transform-origin: center;
        }

        .kite-tail-segment {
          animation: kite-tail-wave 1.5s ease-in-out infinite;
          transform-origin: top center;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0s !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
