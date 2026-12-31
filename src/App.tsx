import { useCallback, useState } from 'react';
import { HeartGate } from './components/HeartGate';
import { InteractiveEnvelope } from './components/InteractiveEnvelope';
import { PhotoCarousel } from './components/PhotoCarousel';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { DEFAULT_MEMORIES } from './utils/photoStorage';

const BACKDROP_IMAGE = '/src/assets/images/newyear_backdrop_1798720610460.jpg';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleUnlock = useCallback(() => {
    setIsUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#08111b] text-[#f6f1e7]">
      {/* Fixed New Year Atmospheric Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <img
          src={BACKDROP_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(8, 17, 27, 0.42) 0%, rgba(8, 17, 27, 0.68) 62%, rgba(5, 11, 18, 0.88) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#08111b] via-[#08111b]/65 to-transparent" />
      </div>

      {/* Falling Snowflakes Overlay */}
      <SnowfallCanvas active={true} />

      <main className="relative z-20">
        {!isUnlocked ? (
          <HeartGate onUnlock={handleUnlock} />
        ) : (
          <div className="animate-unlock-in">
            {/* Hero Stage: Interactive Envelope & Opened Letter */}
            <section
              id="letter"
              className={`flex w-full flex-col items-center px-4 sm:px-8 ${
                isLetterOpen
                  ? 'min-h-dvh justify-start pt-10 pb-12 sm:pt-20 sm:pb-16'
                  : 'min-h-dvh justify-center py-10 sm:py-12'
              }`}
            >
              <InteractiveEnvelope
                onOpenStateChange={setIsLetterOpen}
                onScrollToPhotos={() => scrollToSection('memories')}
              />
            </section>

            {/* Clean Photo Memories Carousel */}
            <PhotoCarousel photos={DEFAULT_MEMORIES} />
          </div>
        )}
      </main>
    </div>
  );
}
