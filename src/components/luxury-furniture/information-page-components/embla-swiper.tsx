'use client';
import WsStaticImage from '@/components/common/WsStaticImage';
import useEmblaCarousel from 'embla-carousel-react';
import { ReactNode, useCallback, useEffect, useState } from 'react';

interface HeroSwiperProps {
  items: ReactNode[];
}

export default function EmblaSwiper({ items }: HeroSwiperProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<number[]>([0]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    const newIndex = emblaApi.selectedScrollSnap();

    setSelectedIndex(newIndex);

    setProgress((prev) => {
      const updated = new Array(prev.length).fill(0);
      return updated;
    });
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (items?.length) {
      setProgress(new Array(items.length).fill(0));
    }
  }, [items]);

  // autoplay effect
  // useEffect(() => {
  //   if (!emblaApi || items?.length < 2) return;

  //   let interval: NodeJS.Timeout;
  //   let progressValue = 0;
  //   const duration = 4000; // 5 seconds
  //   const stepTime = 100; // update every 100ms
  //   const stepPercent = (stepTime / duration) * 100;

  //   const startProgress = () => {
  //     interval = setInterval(() => {
  //       progressValue += stepPercent;

  //       setProgress((prev) => {
  //         const updated = [...prev];
  //         updated[selectedIndex] = Math.min(progressValue, 100);
  //         return updated;
  //       });

  //       if (progressValue >= 100) {
  //         emblaApi.scrollNext();
  //         progressValue = 0;

  //         // Reset progress for all dots
  //         setProgress(new Array(items?.length).fill(0));
  //       }
  //     }, stepTime);
  //   };

  //   startProgress();

  //   return () => clearInterval(interval);
  // }, [emblaApi, selectedIndex, items?.length]);

  return (
    <div className="container-fluid mx-auto !px-0 md:pt-4 md:pb-7 flex justify-between gap-4">
      <section
        className="relative pb-5 md:py-0 mx-auto overflow-hidden"
        ref={emblaRef}
      >
        <div className="flex my-12 md:gap-4 md:rounded-lg">
          {items.map((item, index) => (
            <div className="w-full flex-none basis-full" key={index}>
              {item}

              {/* Current Slider Dots (Mobile only) */}
            </div>
          ))}
        </div>
        {items.length > 1 && (
          <div className="md:hidden flex justify-center -translate-y-20 gap-2">
            {items?.map((_: any, idx: number) => (
              <button
                key={idx}
                onClick={() => {
                  emblaApi?.scrollTo(idx);
                  setProgress(new Array(items.length).fill(0));
                }}
                className={`relative h-1 rounded-full bg-secondary300 overflow-hidden ${selectedIndex === idx ? 'w-8' : 'w-5'}`}
              >
                <span
                  className="absolute left-0 top-0 h-full rounded-full bg-primaryBg transition-all"
                  style={{
                    width: `${progress[idx] || 0}%`,
                  }}
                />
              </button>
            ))}
          </div>
        )}

        {/* Prev/Next buttons */}
        {items.length > 1 && (
          <>
            <button
              className="hidden md:block absolute bg-white/50 py-1.5 px-2.5 rounded-full left-2 top-1/2 -translate-y-1/2 rotate-180"
              onClick={scrollPrev}
            >
              <WsStaticImage
                src={'/images/svg/caret-arrow.svg'}
                alt="Prev"
                width={12}
                height={12}
              />
            </button>
            <button
              className="hidden md:block absolute bg-white/50 py-1.5 px-2.5 rounded-full right-2 top-1/2 -translate-y-1/2"
              onClick={scrollNext}
            >
              <WsStaticImage
                src={'/images/svg/caret-arrow.svg'}
                alt="Next"
                width={12}
                height={12}
              />
            </button>
          </>
        )}


      </section>
    </div>
  );
}
