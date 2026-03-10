import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent } from '@/components/ui/carousel';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { getCookie } from '@/utils/common';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { BookAppSvgIcon, LocationSvgIcon } from '../CommonSvg';
import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';
import CtaButton from './CtaButton';
import { VideoIcon } from 'lucide-react';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
import clsx from 'clsx';

const VisitStoreButton = ({ href, label, bgcolor }: any) => (
  <div className="flex justify-center items-center gap-1.5 mx-3 md:mx-0">
    <CustomLink
      href={href}
      className={clsx(
        "md:hidden md:mx-0 rounded-3xl px-2 md:px-6 flex-auto py-2 flex items-center justify-center gap-1 text-font13 md:text-sm font-redhatMedium tracking-wide",
        bgcolor ? `text-${bgcolor} border border-${bgcolor}` : "text-primaryBg border border-primaryBg"
      )}
    >
      {LocationSvgIcon}
      {label}
    </CustomLink>
    <button
      onClick={() => window.Popin?.('open')}
      className={clsx(
        "flex justify-center flex-auto items-center gap-2 md:max-w-80 px-1 text-left md:px-4 py-2 bg-white text-font13 md:text-sm font-redhatMedium rounded-3xl md:rounded-full transition hover:bg-pr line-clamp-1",
        bgcolor ? `text-${bgcolor} border border-${bgcolor}` : "text-primaryBg border border-primaryBg"
      )}

    >
      <p
        className={clsx(
          "w-6 md:w-5 h-6 md:h-5 rounded-full flex items-center justify-center",
          bgcolor ? `bg-${bgcolor}` : " bg-orange-500"
        )}>
        <VideoIcon className="text-white w-4 md:w-3 h-4 md:h-3 fill-white animate-pulse" />
      </p>
      Live Video Call
    </button>
  </div>
);

const StoreCard = ({ item, isMobile, city }: any) => {
  if (city) {
    return (
      <CustomLink
        href={item?.href}
        webengageEvent="HomePage: Experience Stores"
        webengageProps={{
          'Banner Name': item?.name,
          'Banner Category': 'HomePage: Experience Stores',
          section: 'Experience Stores',
          Source: 'Home',
        }}
        className="flex flex-col items-center text-center md:w-full"
      >
        <div className="w-16 h-16 md:w-[86px] md:h-[86px] md:mt-2 rounded-full bg-muted flex items-center justify-center p-2 md:p-0">
          <span className="p-8 text-xs md:text-sm font-redhatMedium text-black">
            {item?.count}
          </span>
        </div>
        <span className="text-xs md:text-sm font-redhatMedium tracking-wide text-secondarytext mt-1 break-words">
          {item?.name}
        </span>
      </CustomLink>
    );
  }

  return (
    <CustomLink
      href={item?.href}
      className="flex flex-col items-center text-center md:w-full"
    >
      <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center">
        <WsImage
          loading="lazy"
          src={item?.image}
          alt={item?.alt || item?.name}
          width={isMobile ? 52 : 78}
          height={isMobile ? 52 : 78}
          quality={100}
        />
      </div>
      <span className="text-xs md:text-font13 font-redhatMedium text-darkColor tracking-wide">
        {item?.name}
      </span>
      <span className="text-xs text-secondary600 font-redhatRegular tracking-wide min-w-max">
        {item?.count}
      </span>
    </CustomLink>
  );
};

export default function StoresInIndia({ items, isMobile }: any) {
  const dispatch = useDispatch<AppDispatch>();
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const openOffer = () => {
    if (!getCookie('woodenstreetUserAuthToken')) {
      dispatch(openStoreVisitModal());
    }
  };

  const handleVideoClick = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // stop observing after visible once
        }
      },
      { rootMargin: '100px' } // preload a bit before fully visible
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);
  const bgcolor = items?.bgcolor;
  return (
    <div
      ref={containerRef}
      className={clsx(
        "container-fluid mx-auto min-h-[35rem] md:min-h-min md:rounded-xl md:mt-8 md:px-9 md:py-11",
        bgcolor ? `bg-penguinLightColor` : "bg-lightgrayColor"
      )}  >
      <div className="hidden md:flex justify-between items-center">
        {/* Title from backend */}
        {items?.title && (
          <div dangerouslySetInnerHTML={{ __html: items.title }} />
        )}
        {items?.viewAll?.href && (
          <CtaButton
            href={items.viewAll.href}
            target="_blank"
            label={items.viewAll.label}
            webengageEvent="HomePage: Experience Stores"
          />
        )}
      </div>

      <div className="md:!mt-8 md:bg-white rounded-2xl relative md:flex justify-start items-start gap-10 !px-0 md:!p-6 !py-3">
        {/* Video Section */}
        <section className="order-2 !mx-auto aspect-video w-full">
          {isVisible ? (
            <video
              autoPlay={true}
              loop={true}
              controls={false}
              playsInline
              type="video/mp4"
              muted={true}
              poster={items?.media?.thumbnail}
              className="w-full h-full rounded-xl cursor-pointer shadow ring-2 ring-white md:ring-0"
              onClick={handleVideoClick}
            >
              <source src={items?.media?.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <WsHttpsImage
              loading="lazy"
              src={items?.media?.thumbnail}
              width={100}
              height={100}
              alt="Loading video..."
              className="w-full h-full rounded-xl object-cover"
            />
          )}
        </section>

        {/* Desktop store cards */}
        <section className="w-full md:min-w-max">
          <div className="hidden md:grid grid-rows-2 grid-cols-6 grid-flow-row auto-cols-[95px] py-3 md:py-0 gap-y-4 gap-x-2">
            {isVisible &&
              items?.items?.map((item: any, idx: number) => (
                <StoreCard
                  item={item}
                  isMobile={isMobile}
                  key={idx}
                  city={idx === items.items.length - 1}
                />
              ))}
          </div>

          {/* CTA buttons on desktop */}
          <section className="hidden md:flex justify-start items-center gap-3 mt-7">
            {items?.cta[0]?.href && (
              <VisitStoreButton
                href={items.cta[0].href}
                label={items.cta[0].label}
                bgcolor={bgcolor}
              />
            )}
            <Button
              onClick={() => openOffer()}
              variant="outline"
              className={clsx(
                "px-6 py-2.5 text-sm rounded-full hover:bg-white font-redhatMedium",
                bgcolor ? `text-${bgcolor} border-${bgcolor} stroke-${bgcolor}` : "text-primaryBg border-primaryBg"
              )}
            >
              {BookAppSvgIcon}
              {items?.cta[1]?.label}
            </Button>
          </section>
        </section>

        {/* Mobile carousel */}
        {isVisible && (
          <Carousel
            opts={{
              dragFree: true,
              slidesToScroll: 1,
              containScroll: 'keepSnaps',
            }}
            className="absolute md:hidden top-[75%] max-w-[96%] bg-white shadow-md rounded-lg left-1/2 transform -translate-x-1/2 py-5 "
          >
            {/* Title */}
            {items?.title && (
              <div dangerouslySetInnerHTML={{ __html: items.title }} />
            )}

            <p className="md:hidden my-5 h-0.5 w-28 mt-2 rounded-full mx-auto bg-secondary200" />

            <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-6 grid-flow-row gap-x-[5rem] pb-4 mx-10">
              {items?.items?.map((item: any, idx: number) => (
                <StoreCard
                  item={item}
                  isMobile={isMobile}
                  key={idx}
                  city={idx === items.items.length - 1}
                />
              ))}
            </CarouselContent>

            {items?.cta[0]?.href && (
              <VisitStoreButton
                href={items.cta[0].href}
                label={items.cta[0].label}
                bgcolor={bgcolor}
              />
            )}
          </Carousel>
        )}
      </div>
    </div>
  );
}
