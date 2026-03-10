import CustomLink from '@/components/CustomLink';
import TextExpand from '@/components/common/TextExpand';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import WsImage from '../common/WsImage';
import { useEffect, useRef, useState } from 'react';

export default function CategoryShowcase({ items, isMobile }: any) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '100px',
      }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="container-fluid mx-auto my-5 md:px-0 md:my-7 border-b md:border-0"
    >
      <div className="py-5 text-center">
        <div
          className="text-center pb-1 md:pb-0 md:text-left text-font19 md:text-2xl tracking-wide font-redhatMedium text-secondarytext whitespace-nowrap"
          dangerouslySetInnerHTML={{ __html: items?.title }}
        />
        <TextExpand
          content={items?.subtitle}
          isHtml={true}
          hasSymbols={false}
          className="text-secondary600 !text-font12 font-redhatRegular ml-0 md:text-left mx-auto md:ml-0  md:w-full"
        />
      </div>

      {isVisible ? (
        isMobile ? (
          <div className="grid grid-rows-2 grid-cols-3 gap-y-3.5 gap-x-2 pb-6 md:pb-5">
            {items?.categories?.map((item: any) => (
              <CustomLink
                href={item?.href}
                className="mx-auto text-center"
                key={item?.id}
                webengageEvent="Category Showcase Clicked"
                webengageProps={{
                  'Banner Name': item?.alt,
                  'Banner Category': 'Category Showcase',
                  section: 'Category Showcase Swiper',
                  Source: 'Home',
                }}
              >
                <WsImage
                  src={item?.image}
                  alt={item?.alt}
                  width={192}
                  loading="lazy"
                  height={163}
                  quality={100}
                  className="rounded-md mb-1 min-w-24 min-h-24 md:h-auto md:w-auto"
                />
                <p className="text-center font-redhatMedium text-darkColor tracking-wide text-font13 pt-1 md:px-0">
                  {item.name}
                </p>
              </CustomLink>
            ))}
          </div>
        ) : (
          <Swiper
            slidesPerView={5}
            spaceBetween={10}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
          >
            {items?.categories?.map((item: any) => (
              <SwiperSlide key={item?.id}>
                <CustomLink
                  href={item?.href}
                  className="mx-auto text-center group"
                >
                  <figure className="overflow-hidden rounded-lg transition-all">
                    <WsImage
                      src={item?.image}
                      alt={item?.alt}
                      width={500}
                      loading="lazy"
                      height={500}
                      quality={100}
                      className="rounded-md group-hover:scale-110 transition-all"
                    />
                  </figure>
                  <p className="text-center font-redhatMedium pt-2 md:p-5 text-darkColor tracking-wide text-xs md:text-font15 group-hover:text-primaryBg transition-all">
                    {item?.name}
                  </p>
                </CustomLink>
              </SwiperSlide>
            ))}
          </Swiper>
        )
      ) : (
        <div className="h-[300px] md:h-[400px]" />
      )}
    </section>
  );
}
