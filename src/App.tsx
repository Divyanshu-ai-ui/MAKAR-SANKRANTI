import { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { AnimatedSky } from './components/AnimatedSky';
import { AnimationToggle } from './components/AnimationToggle';
import { CountdownTimer } from './components/CountdownTimer';
import { EventCard } from './components/EventCard';
import { RegistrationSection } from './components/RegistrationSection';

function App() {
  const GOOGLE_FORM_URL = 'https://forms.gle/L2fDe2vftjgHTEjC7';
  const EVENT_DATE = new Date('2025-11-13T09:00:00+05:30');

  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setAnimationsEnabled(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleAnimations = () => {
    setAnimationsEnabled(!animationsEnabled);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {animationsEnabled && !prefersReducedMotion && <AnimatedSky />}

      <div className="relative z-10">
        <AnimationToggle
          animationsEnabled={animationsEnabled}
          onToggle={toggleAnimations}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div className="min-h-screen flex flex-col justify-center py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">

              <header className="text-center mb-8 md:mb-12 animate-fade-in-down">
                <div className="flex justify-center mb-6">
                  <img
                    src="/WhatsApp Image 2025-11-02 at 16.24.16.jpeg"
                    alt="Ganga Bhumi Club - Celebrating Makar Sankranti tradition and culture"
                    className="w-32 h-32 md:w-48 md:h-48 object-contain rounded-full shadow-2xl border-4 border-orange-400 transform transition-transform hover:scale-105 duration-300"
                  />
                </div>

                <h1 className="text-4xl md:text-6xl font-bold text-orange-700 mb-3 tracking-tight drop-shadow-lg">
                  Makar Sankranti Mela 2026
                </h1>

                <p className="text-xl md:text-2xl text-orange-600 font-semibold mb-2 drop-shadow">
                  Presented by Ganga Bhumi Club
                </p>

                <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-gray-800 mt-6">
                  <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
                    <Calendar className="w-5 h-5 text-orange-500" />
                    <span className="text-base md:text-lg font-semibold">November 13, 2025</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
                    <Clock className="w-5 h-5 text-orange-500" />
                    <span className="text-base md:text-lg font-semibold">09:00 AM IST</span>
                  </div>
                </div>
              </header>

              <EventCard>
                <CountdownTimer eventDate={EVENT_DATE} />

                <div className="border-t-2 border-gray-200 my-8"></div>

                <RegistrationSection googleFormUrl={GOOGLE_FORM_URL} />
              </EventCard>

              <footer className="text-center text-gray-700 text-sm md:text-base drop-shadow">
                <p className="font-semibold">© 2025 Ganga Bhumi Club. All rights reserved.</p>
                <p className="mt-2 text-gray-600">Celebrating the spirit of Makar Sankranti together</p>
              </footer>

            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0s !important;
            transition-duration: 0s !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
