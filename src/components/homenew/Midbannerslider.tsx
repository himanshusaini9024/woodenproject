'use client';
/* eslint-disable prefer-const */

import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { useMediaQuery } from '@react-hook/media-query';
import LazyLoadWrapper from '../lazyLoad/LazyLoadWrapper';

const Midbannerslider = ({ items }: any) => {
  const isMobile = useMediaQuery('(max-width: 997px)');

  // EMBLA
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setSelectedIndex(index);
    setProgress(new Array(items?.length || 0).fill(0));
  }, [emblaApi, items]);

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

  // Autoplay (Mobile Only)
  useEffect(() => {
    if (!isMobile || !emblaApi || items?.length < 2) return;

    let interval: NodeJS.Timeout;
    let value = 0;
    const duration = 4000;
    const stepTime = 100;
    const stepPercent = (stepTime / duration) * 100;

    interval = setInterval(() => {
      value += stepPercent;

      setProgress((prev) => {
        const updated = [...prev];
        updated[selectedIndex] = Math.min(value, 100);
        return updated;
      });

      if (value >= 100) {
        emblaApi.scrollNext();
        value = 0;
        setProgress(new Array(items.length).fill(0));
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [emblaApi, selectedIndex, isMobile, items?.length]);

  // SWIPER DESKTOP ONLY
  if (!isMobile) {
    return (
      <section className="container-fluid rounded-lg">
        <Swiper
          slidesPerView={3}
          spaceBetween={10}
          navigation
          modules={[Navigation]}
          className="mySwiper my-8 rounded-lg"
        >
          <LazyLoadWrapper>
            {items?.map((item: any, idx: number) => (
              <SwiperSlide key={idx}>
                <CustomLink
                  href={item?.href}
                  className="mx-auto text-center rounded-lg"
                >
                  <WsImage
                    src={item.image}
                    alt={item.alt || item.name}
                    width={500}
                    lazy={true}
                    loading="lazy"
                    height={300}
                    className="rounded-lg"
                  />
                </CustomLink>
              </SwiperSlide>
            ))}
          </LazyLoadWrapper>
        </Swiper>
      </section>
    );
  }

  // MOBILE — EMBLA ONLY
  return (
    <section className="container-fluid">
      <div className="overflow-hidden mt-5 mb-4 rounded-lg" ref={emblaRef}>
        <div className="flex">
          {items?.map((item: any, idx: number) => (
            <div key={idx} className="min-w-full px-2">
              <LazyLoadWrapper>
                <CustomLink href={item?.href}>
                  <WsImage
                    src={item.image}
                    alt={item.alt}
                    width={500}
                    lazy={true}
                    loading="lazy"
                    height={300}
                    className="rounded-lg"
                  />
                </CustomLink>
              </LazyLoadWrapper>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Dots */}
      {items?.length > 1 && (
        <div className="md:hidden flex justify-center mb-5 gap-2">
          {items?.map((_: any, idx: number) => (
            <button
              key={idx}
              aria-label="swiper-dots"
              onClick={() => {
                emblaApi?.scrollTo(idx);
                setProgress(new Array(items.length).fill(0));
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
  );
};

export default Midbannerslider;
