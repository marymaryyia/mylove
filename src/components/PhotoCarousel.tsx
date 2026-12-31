import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { MemoryPhoto } from '../types/memories';

interface PhotoCarouselProps {
  photos: MemoryPhoto[];
}

export function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (photos.length === 0) {
      setActiveIndex(0);
      setLightboxIndex(null);
    } else if (activeIndex >= photos.length) {
      setActiveIndex(photos.length - 1);
    }
  }, [photos.length, activeIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight' && photos.length > 0) {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft' && photos.length > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  const goPrev = () => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  if (photos.length === 0) {
    return null;
  }

  const prevIndex = photos.length > 1 ? (activeIndex - 1 + photos.length) % photos.length : null;
  const nextIndex = photos.length > 1 ? (activeIndex + 1) % photos.length : null;
  const currentPhoto = photos[activeIndex] ?? null;

  return (
    <section
      id="memories"
      aria-label="Photo memories"
      className="relative z-20 mx-auto w-full max-w-[1180px] px-4 pt-12 pb-24 sm:px-8 sm:pt-16"
    >
      <div
        className="relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-center justify-center gap-6 py-4 md:gap-10">
          {/* Previous Peek Card (Desktop/Tablet) */}
          {prevIndex !== null && photos[prevIndex] && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="paper-surface hidden w-[230px] shrink-0 cursor-pointer rounded-[3px] p-3 pb-8 text-left opacity-55 shadow-2xl transition-all duration-300 ease-out hover:opacity-85 lg:block lg:-rotate-3 lg:scale-95 focus-visible:outline-2 focus-visible:outline-[#d6b16d]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#1b2735]">
                {brokenIds[photos[prevIndex].id] ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#122233] to-[#2d1c22] p-4 text-center font-editorial text-sm italic text-[#d6b16d]">
                    Memory
                  </div>
                ) : (
                  <img
                    src={photos[prevIndex].src}
                    alt={photos[prevIndex].caption}
                    referrerPolicy="no-referrer"
                    style={
                      photos[prevIndex].objectPosition
                        ? { objectPosition: photos[prevIndex].objectPosition }
                        : undefined
                    }
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [photos[prevIndex].id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </button>
          )}

          {/* Left Arrow (Tablet & Desktop) */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="z-20 hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] backdrop-blur-sm transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6b16d] sm:flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Active Center Polaroid Monograph Card */}
          {currentPhoto && (
            <div className="paper-surface group relative w-full max-w-[340px] rounded-[3px] p-3 pb-5 text-[#241d17] shadow-[0_32px_80px_rgba(0,0,0,0.65)] transition-transform duration-300 sm:max-w-[390px] sm:p-4 sm:pb-7">
              <button
                type="button"
                onClick={() => setLightboxIndex(activeIndex)}
                aria-label="Open photo fullscreen"
                className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[2px] bg-[#142230] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7d1f2a]"
              >
                {brokenIds[currentPhoto.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#122233] via-[#1b2c3e] to-[#2e1c24] p-6 text-center">
                    <span className="font-editorial text-2xl italic text-[#f3ece0]">
                      Memory
                    </span>
                  </div>
                ) : (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    referrerPolicy="no-referrer"
                    style={
                      currentPhoto.objectPosition
                        ? { objectPosition: currentPhoto.objectPosition }
                        : undefined
                    }
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [currentPhoto.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#08111b]/60 text-[#f8f4ec] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              {currentPhoto.caption && (
                <p className="font-editorial mt-4 px-1 text-center text-[20px] font-medium leading-[1.35] text-[#271f18]">
                  {currentPhoto.caption}
                </p>
              )}
            </div>
          )}

          {/* Right Arrow (Tablet & Desktop) */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="z-20 hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] backdrop-blur-sm transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6b16d] sm:flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Next Peek Card (Desktop/Tablet) */}
          {nextIndex !== null && nextIndex !== prevIndex && photos[nextIndex] && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="paper-surface hidden w-[230px] shrink-0 cursor-pointer rounded-[3px] p-3 pb-8 text-left opacity-55 shadow-2xl transition-all duration-300 ease-out hover:opacity-85 lg:block lg:rotate-3 lg:scale-95 focus-visible:outline-2 focus-visible:outline-[#d6b16d]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#1b2735]">
                {brokenIds[photos[nextIndex].id] ? (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#122233] to-[#2d1c22] p-4 text-center font-editorial text-sm italic text-[#d6b16d]">
                    Memory
                  </div>
                ) : (
                  <img
                    src={photos[nextIndex].src}
                    alt={photos[nextIndex].caption}
                    referrerPolicy="no-referrer"
                    style={
                      photos[nextIndex].objectPosition
                        ? { objectPosition: photos[nextIndex].objectPosition }
                        : undefined
                    }
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [photos[nextIndex].id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </button>
          )}
        </div>

        {/* Indicator dots (with flanking arrows on mobile for thumb-friendly full-width cards) */}
        {photos.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-5 sm:mt-8 sm:gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] backdrop-blur-sm transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6b16d] sm:hidden"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {photos.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show photo ${idx + 1}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6b16d] ${
                      isActive ? 'w-8 bg-[#d6b16d]' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] backdrop-blur-sm transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6b16d] sm:hidden"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[lightboxIndex].caption || 'Photo view'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050b12]/92 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo view"
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) =>
                  prev === null ? null : (prev - 1 + photos.length) % photos.length
                );
              }}
              aria-label="Previous photo"
              className="absolute bottom-6 left-8 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[84vh] max-w-3xl flex-col items-center gap-3 pb-14 sm:max-h-[90vh] sm:gap-4 sm:pb-0"
          >
            <img
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].caption}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto max-w-full rounded-[3px] object-contain shadow-2xl sm:max-h-[76vh]"
            />
            {photos[lightboxIndex].caption && (
              <p className="font-editorial max-w-xl text-center text-xl text-[#f8f4ec] sm:text-2xl">
                {photos[lightboxIndex].caption}
              </p>
            )}
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) =>
                  prev === null ? null : (prev + 1) % photos.length
                );
              }}
              aria-label="Next photo"
              className="absolute right-8 bottom-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b1623]/80 text-[#f8f4ec] transition-colors hover:border-[#d6b16d] hover:text-[#d6b16d] sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
