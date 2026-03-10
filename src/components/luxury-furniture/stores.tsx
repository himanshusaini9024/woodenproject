import { Button } from '@/components/ui/button';
import { Carousel } from '@/components/ui/carousel';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { getCookie } from '@/utils/common';
import React from 'react';
import { useDispatch } from 'react-redux';
import { BookAppSvgIcon, LocationSvgIcon } from '../CommonSvg';
import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';

const VisitStoreButton = ({ href, label }: any) => (
  <CustomLink
    href={href}
    className={`mx-auto md:mx-0 rounded-3xl max-w-max px-10 md:px-6 py-2 flex items-center gap-1 text-sm font-redhatMedium tracking-wide text-white bg-primaryBg`}
  >
    {LocationSvgIcon}
    {label}
  </CustomLink>
);

const StoreCard = ({ item, isMobile, city }: any) => {
  if (city) {
    return (
      <CustomLink
        href={item?.href}
        className="inline-flex md:flex md:flex-col items-center text-center md:w-full"
      >
        <div className="w-16 h-16 md:w-[86px] md:h-[86px] md:mt-2 rounded-full bg-muted flex items-center justify-center p-2 md:p-0">
          <span className=" block p-8 text-xs md:text-sm font-redhatMedium text-black">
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
      className="inline-flex md:flex flex-col items-center text-center md:w-full mr-3"
    >
      <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center">
        <WsImage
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

  return (
    <div className="container-fluid mx-auto bg-lightgrayColor min-h-[35rem] md:min-h-min md:rounded-xl md:mt-8 md:px-9 md:py-11">
      <div className="md:!mt-8 md:bg-white rounded-2xl relative md:flex justify-start items-start gap-10 !px-0 md:!p-6 !py-3">
        <section className="order-2 !mx-auto aspect-video w-full ">
          <video
            autoPlay={true}
            loop={true}
            controls={false}
            playsInline
            type="video/mp4"
            muted={true}
            poster={items?.media?.thumbnail}
            className="w-full h-full rounded-xl cursor-pointer shadow ring-2 ring-white md:ring-0"
            onClick={(e) => handleVideoClick(e)}
            onTouchStart={undefined}
          >
            <source src={items?.media?.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </section>

        {/* Desktop view */}
        <section className="w-full md:min-w-max">
          <div className="hidden md:grid grid-rows-2 grid-cols-6 grid-flow-row auto-cols-[95px] py-3 md:py-0 gap-y-4 gap-x-2">
            {items?.items?.map((item: any, idx: number) => (
              <StoreCard item={item} isMobile={isMobile} key={idx} city={idx === items.items.length - 1} />
            ))}
          </div>
          <section className="hidden md:flex justify-start items-center gap-3 mt-7">
            {items?.cta[0]?.href && (
              <VisitStoreButton
                href={items.cta[0].href}
                label={items.cta[0].label}
              />
            )}
            <Button
              onClick={() => openOffer()}
              variant="outline"
              className="px-6 py-2 text-sm rounded-full hover:bg-white font-redhatMedium text-primaryBg border-primaryBg hover:text-primaryBg"
            >
              {BookAppSvgIcon}
              {items?.cta[1]?.label}
            </Button>
          </section>
        </section>

        {/* Mobile view */}
        <Carousel
          opts={{
            dragFree: true,
            slidesToScroll: 1,
            containScroll: 'keepSnaps',
          }}
          className="md:hidden bg-white shadow-md rounded-lg py-5 "
        >
          {/* CSS is written in backend */}
          {items?.title && (
            <div dangerouslySetInnerHTML={{ __html: items.title }} />
          )}

          <p className="md:hidden my-5 h-0.5 w-28 mt-2 rounded-full mx-auto bg-secondary200" />

          <div className="block md:hidden pb-4 whitespace-nowrap overflow-x-auto scrollbar-hide px-3">
            {items?.items?.map((item: any, idx: number) => (
              <StoreCard item={item} isMobile={isMobile} key={idx} city={idx === items.items.length - 1} />
            ))}
          </div>
          {items?.cta[0]?.href && (
            <VisitStoreButton
              href={items.cta[0].href}
              label={items.cta[0].label}
            />
          )}
          {/* {isMobile && <VisitStoreButton />} */}
        </Carousel>
      </div>
    </div>
  );
}
