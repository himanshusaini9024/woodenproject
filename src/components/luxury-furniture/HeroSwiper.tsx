
'use client';
import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import { useMediaQuery } from "@react-hook/media-query";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import WsStaticImage from '../common/WsStaticImage';
import CustomLinkIOS from '../CustomLinkIOS';

interface HeroSwiperProps {
  product?: any
}

export default function HeroSwiper({ product }: HeroSwiperProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const banners = [
    {
      href: '/luxury-chairs',
      alt: 'Premium Luxury Chairs',
      name: 'Luxury Chairs',
      mimage: 'data/ws-nextjs/luxury-beta/banner-3m.jpg',
      image: 'data/ws-nextjs/luxury-beta/banner-3.jpg?v=01',
    },
    {
      href: 'collection/udaipur',
      alt: 'Udaipur Collection',
      name: 'Udaipur Collection',
      mimage: 'data/ws-nextjs/luxury-beta/banner-21m.jpg',
      image: 'data/ws-nextjs/luxury-beta/banner-2.jpg?v=02'
    },
    {
      href: 'collection/aligne',
      alt: 'Aligne Collection',
      name: 'Aligne Collection',
      mimage: 'data/ws-nextjs/luxury-beta/banner-1m.jpg',
      image: 'data/ws-nextjs/luxury-beta/banner-1.jpg?v=01',
    },
    {
      href: 'collection/tarash',
      alt: 'Tarash Collection',
      name: 'Tarash Collection',
      mimage: 'data/ws-nextjs/luxury-beta/banner-4m.jpg',
      image: 'data/ws-nextjs/luxury-beta/banner-4.jpg?v=01',
    }

  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState<number[]>([0]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setProgress([0]);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <div className="px-0 md:px-3 md:pt-4 md:pb-7 flex justify-between gap-4">
      <section
        className="relative pb-4 md:py-0 mx-0 overflow-hidden rounded-none min-h-96 md:min-h-[550px]"
        ref={emblaRef}
      >
        <div className="flex md:gap-4 md:rounded-lg pb-0 md:p-0">
          {product ? (
            <WsImage
              src={isMobile ? product?.bannermobile : product?.banner}
              width={isMobile ? 372 : 1440}
              height={isMobile ? 190 : 679}
              alt={product.title}
              title={product.name}
              className="rounded-lg p-3 pb-0 md:p-0 mx-auto md:mx-0 w-auto h-auto"
            />
          ) : (
            banners.map((banner, index) => (
              <Card
                className="w-full flex-none basis-full md:last:mr-4 border-none shadow-none"
                key={index}
              >
                <CardContent className="p-0 my-0 mx-[10px] md:mx-0">
                  <CustomLinkIOS
                    href={banner.href}
                    className="block rounded-lg"
                    webengageEvent="Hero Swiper Clicked"
                    webengageProps={{
                      bannerIndex: index,
                      'Banner Name': banner.name,
                      'Banner Category': 'Hero Swiper',
                      section: 'Hero Swiper',
                      Source: 'Home',
                    }}
                  >
                    <WsImage
                      src={isMobile ? banner.mimage : banner.image}
                      width={isMobile ? 372 : 1440}
                      height={isMobile ? 190 : 679}
                      alt={banner.alt}
                      title={banner.name}
                      className="rounded-lg mx-auto md:mx-0 w-auto h-auto"
                    />
                  </CustomLinkIOS>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {!product && banners.length > 1 && (
          <>
            {/* Prev/Next buttons */}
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

        {/* Current Slider Dots (Mobile only) */}
        {!product && banners.length > 1 && (
          <div className="md:hidden flex justify-center mt-4 gap-2">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  emblaApi?.scrollTo(idx);
                  setProgress(new Array(banners.length).fill(0));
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
    </div>
  );
}
