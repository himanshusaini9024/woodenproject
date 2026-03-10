'use client';
import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import WsStaticImage from '../common/WsStaticImage';
import CustomLinkIOS from '../CustomLinkIOS';

export default function HeroSwiper({ items, isMobile }: any) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<number[]>([]);

  // update selected dot on change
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

  // attach select listener
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (items?.main?.length) {
      setProgress(new Array(items.main.length).fill(0));
    }
  }, [items]);

  // autoplay effect
  useEffect(() => {
    if (!emblaApi || items?.main?.length < 2) return;

    let interval: NodeJS.Timeout;
    let progressValue = 0;
    const duration = 4000; // 5 seconds
    const stepTime = 100; // update every 100ms
    const stepPercent = (stepTime / duration) * 100;

    const startProgress = () => {
      interval = setInterval(() => {
        progressValue += stepPercent;

        setProgress((prev) => {
          const updated = [...prev];
          updated[selectedIndex] = Math.min(progressValue, 100);
          return updated;
        });

        if (progressValue >= 100) {
          emblaApi.scrollNext();
          progressValue = 0;

          // Reset progress for all dots
          setProgress(new Array(items.main.length).fill(0));
        }
      }, stepTime);
    };

    startProgress();

    return () => clearInterval(interval);
  }, [emblaApi, selectedIndex, items?.main?.length]);

  return (
    <div className="container-fluid mx-auto !px-0 md:pt-4 md:pb-7 flex justify-between gap-4 bg-white">
      <section
        className="relative w-full md:w-[63%] pb-5 md:py-0 mx-0 overflow-hidden md:rounded-lg "
        ref={emblaRef}
      >
        <div className="flex md:gap-4 md:rounded-lg">
          {items?.main?.map((item: any, index: number) => (
            <Card
              key={index}
              className="w-fit flex-none basis-full md:last:mr-4 border-none shadow-none"
            >
              <CardContent className="p-0 my-0 mx-[10px] md:mx-0">
                <CustomLinkIOS
                  href={item?.href}
                  className="block rounded-lg md:h-[470px] md:min-h-[470px]"
                  webengageEvent="Hero Swiper Clicked"
                  webengageProps={{
                    bannerIndex: index,
                    'Banner Name': item?.alt + ' ' + 'index:' + index,
                    'Banner Category': 'HomePage: Hero Swiper left side',
                    section: 'Hero Swiper',
                    Source: 'Home',
                  }}
                >
                  <WsImage
                    src={item?.image}
                    width={isMobile ? 372 : 1440}
                    height={isMobile ? 190 : 679}
                    alt={item?.alt}
                    title={item?.name}
                    lazy={index !== 0}        // only non-first slides lazy load
                    priority={index === 0}    // only first slide is priority
                    className="rounded-lg mx-auto md:mx-0 w-auto h-auto"
                  />
                </CustomLinkIOS>
              </CardContent>
            </Card>
          ))}
        </div>

        <button
          className="hidden md:block absolute bg-white/50 p-2 rounded-full left-2 top-1/2 "
          onClick={scrollPrev}
        >
          <WsStaticImage
            src={'/images/client/CaretLeft.svg'}
            alt="Check"
            width={16}
            height={16}
          />
        </button>

        <button
          className="hidden md:block absolute bg-white/50 p-2 rounded-full right-2 top-1/2 -translate-y-1/2"
          onClick={scrollNext}
        >
          <WsStaticImage
            src={'/images/client/CaretRight.svg'}
            alt="Check"
            width={16}
            height={16}
          />
        </button>

        {/* Current Slider Dots (Mobile only) */}
        {items?.main?.length > 1 && (
          <div className="md:hidden flex justify-center mt-4 gap-2">
            {items?.main?.map((_: any, idx: number) => (
              <button
                key={idx}
                aria-label="swiper-dots"
                onClick={() => {
                  emblaApi?.scrollTo(idx);
                  setProgress(new Array(items.main.length).fill(0));
                }}
                className={`relative h-1 rounded-full bg-secondary200 overflow-hidden ${selectedIndex === idx ? 'w-8' : 'w-5'}`}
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
      </section>

      {/* Right-side fixed images (Desktop only) */}
      <section className="hidden md:flex flex-col justify-between w-[37%] gap-4">
        {items?.side?.map((item: any, index: number) => (
          <Card key={index} className="border-none shadow-none">
            <CardContent className="p-0">
              <CustomLinkIOS
                href={item?.href}
                className="rounded-lg block"
                webengageEvent="Hero Swiper Clicked"
                webengageProps={{
                  bannerIndex: index,
                  'Banner Name': item?.alt + ' ' + 'index:' + index,
                  'Banner Category': 'HomePage: Hero Swiper Right Side',
                  section: 'Hero Swiper',
                  Source: 'Home',
                }}
              >
                <WsImage
                  src={item?.image}
                  width={552}
                  height={592}
                  alt={item?.alt}
                  title={item?.name}
                  className="object-fill rounded-lg mx-auto w-auto h-auto"
                />
              </CustomLinkIOS>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
