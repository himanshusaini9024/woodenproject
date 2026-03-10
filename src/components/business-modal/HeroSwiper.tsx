'use client';
import WsImage from '@/components/common/WsImage';
import { Card, CardContent } from '@/components/ui/card';
import { useMediaQuery } from '@react-hook/media-query';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import WsStaticImage from '../common/WsStaticImage';
import Image from 'next/image';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { useDispatch } from 'react-redux';
import DesignFrom from './DesignFrom';

interface HeroSwiperProps {
  product?: any;
}

export default function HeroSwiper({ product }: HeroSwiperProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const dispatch = useDispatch();

  const banners = [
    {
      sourceId: 40,
      alt: 'Hospitality Project Design',
      mimage: '/images/bulk-order/banner-3m.png',
      image: '/images/bulk-order/banner-3.jpg',
      heading: 'Hospitality Projects',
      subheading: 'Work 1:1 with expert interior designers ',
      notes: 'Lead from bulk order',
    },
    {
      sourceId: 48,
      alt: 'Residential Project Design',
      mimage: '/images/bulk-order/banner-1m.png',
      image: '/images/bulk-order/banner-1.jpg',
      heading: 'Residential Projects',
      subheading: 'Work 1:1 with expert interior designers ',
      notes: 'Lead from bulk order',
    },
    {
      sourceId: 78,
      alt: 'Office Design',
      mimage: '/images/bulk-order/banner-2m.png',
      image: '/images/bulk-order/banner-2.jpg',
      heading: 'Office Projects',
      subheading: 'Work 1:1 with expert interior designers ',
      notes: 'Lead from bulk order',
    },

  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const currentBanner = banners[selectedIndex];

  return (
    <div className="container-fluid mx-auto !px-0 md:pt-4 md:pb-7">
      {/* Desktop Slider */}
      {!isMobile && (
        <section
          className="relative overflow-hidden rounded-xl min-h-96 md:min-h-[550px]"
          ref={emblaRef}
        >
          <div className="flex md:gap-4">
            {product ? (
              <WsImage
                src={product?.banner}
                width={1440}
                height={679}
                alt={product.title}
                title={product.name}
                className="rounded-lg w-full object-cover"
              />
            ) : (
              banners.map((banner, index) => (
                <Card
                  className="w-full flex-none basis-full border-none shadow-none"
                  key={index}
                >
                  <CardContent className="p-0">
                    <Image
                      src={banner.image}
                      width={1440}
                      height={679}
                      alt={banner.alt}
                      className="rounded-lg w-full object-cover"
                    />
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Overlay form */}
          <div className="absolute inset-0 flex flex-col justify-center items-start px-14">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-6 w-full max-w-sm">
              <h2 className="text-lg md:text-2xl font-redhatRegular tracking-wide text-secondary700">
                Place Your Bulk Orders {' '}
                <b className="block text-3xl font-redhatMedium text-secondarytext">
                  {currentBanner.heading}
                </b>
              </h2>
              <p className="mt-1 text-font15 text-secondarytext font-redhatRegular tracking-wide">
                {currentBanner.subheading}
              </p>
              <p className="h-1 w-24 border-b pt-4" />
              <DesignFrom
                sourceId={currentBanner.sourceId}
                notes={currentBanner?.notes}
              />
            </div>
            {/* <p className='block text-white uppercase text-center mt-2 font-redhatRegular tracking-wider ml-16'>The #1 Interior Design Service</p> */}
          </div>

          {/* Arrows */}
          {!product && banners.length > 1 && (
            <div className="z-50">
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
            </div>
          )}
        </section>
      )}

      {/* Mobile Slider */}
      {isMobile && (
        <section
          className="relative overflow-hidden rounded-xl min-h-60"
          ref={emblaRef}
        >
          <div className="flex">
            {product ? (
              <WsImage
                src={product?.bannermobile}
                width={372}
                height={190}
                alt={product.title}
                title={product.name}
                className="rounded-lg w-full object-cover"
              />
            ) : (
              banners.map((banner, index) => (
                <Card
                  className="w-full flex-none basis-full border-none shadow-none relative px-3"
                  key={index}
                >
                  <CardContent className="p-0 relative">
                    <Image
                      src={banner.mimage}
                      width={372}
                      height={190}
                      alt={banner.alt}
                      className="rounded-lg w-full object-cover"
                    />

                    {/* Overlay content */}
                    <div className="absolute inset-0 flex flex-col justify-end items-start p-5 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-lg">
                      <h2 className="text-base md:text-3xl font-redhatRegular tracking-wide text-white">
                        {`Design your`}
                        <b className="block text-2xl font-redhatRegular">
                          {currentBanner.heading}
                        </b>
                      </h2>
                      <button
                        className="mt-3 px-6 py-2 rounded-full bg-primaryBg text-white  tracking-wide text-sm font-redhatRegular shadow-lg"
                        onClick={() =>
                          dispatch(
                            setConsultationModalState({
                              sourceId:currentBanner?.sourceId ,
                              notes: 'Lead from CTA Label: Get Started',
                            })
                          )
                        }
                      >
                        Book a <span className="text-yellow-300">FREE</span>{' '}
                        Consultation
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Filled Dots */}
          {!product && banners.length > 1 && (
            <div className="md:hidden flex justify-center my-4 gap-2 relative z-20">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={`h-2 w-2 rounded-full transition-all ${selectedIndex === idx
                    ? 'bg-primaryBg scale-110'
                    : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
