import CustomLink from '@/components/CustomLink';
import WsImage from '@/components/common/WsImage';
import { SectionDescription } from '@/components/ui/typography';
import { useMediaQuery } from "@react-hook/media-query";
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


export default function Collection({ product }: any) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <section className="container-fluid mx-auto my-5 md:px-0 md:my-7">
      <div className="py-5 text-center md:mb-5">
        <h1 className="text-center pb-1 md:pb-0 text-xl md:text-2xl uppercase tracking-wide font-redhatMedium md:font-redhatRegular text-secondarytext whitespace-nowrap">
          {product?.title}
        </h1>
        <SectionDescription className="mx-auto md:w-[50rem] text-font14 text-center font-redhatRegular text-secondary600 md:text-secondarytext tracking-wider mt-1">
          {product?.description}
        </SectionDescription>
      </div>

      {isMobile ? (
        <div className="grid grid-rows-2 grid-cols-2 gap-y-3.5 gap-x-2 pb-2 md:pb-5">
          {product?.collection?.map((item: any) => {
            return (
              <CustomLink
                href={item?.url}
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
                  height={163}
                  quality={100}
                  className="rounded-md mb-1 min-w-24 min-h-24 md:h-auto md:w-auto"
                />
                <p className="text-center font-redhatRegular text-darkColor tracking-wide text-xs pt-1 md:px-0">
                  {item.name}
                </p>
                <div className="flex justify-center items-center gap-2">
                  <span className="text-font14 md:text-font15 leading-6 tracking-wide font-redhatMedium text-secondarytext">
                    {item.price}
                  </span>
                  <span className="text-xs md:text-sm leading-6 line-through tracking-wide font-redhatRegular text-secondary600">
                    {item.original_price}
                  </span>
                </div>
              </CustomLink>
            );
          })}
        </div>
      ) : (
        <Swiper
          slidesPerView={4}
          spaceBetween={10}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
        >
          {product?.collection?.map((item: any) => (
            <SwiperSlide key={item?.name}>
              <CustomLink
                href={item?.url}
                className="mx-auto text-center group"
              >
                <figure className="overflow-hidden rounded-lg transition-all">
                  <WsImage
                    src={item?.image}
                    alt={item?.alt}
                    width={500}
                    height={500}
                    quality={100}
                    className="rounded-md group-hover:scale-110 transition-all"
                  />
                </figure>
                <p className="text-center font-redhatRegular pt-2  text-secondarytext tracking-wide text-xs md:text-base">
                  {item?.name}
                </p>

                <div className="flex justify-center items-center space-x-3">
                  <span className="text-sm leading-6 tracking-wide font-redhatMedium text-darkColor">
                    {item.price}
                  </span>
                  <span className="text-sm leading-6 line-through tracking-wide font-redhatRegular text-secondary600">
                    {item.original_price}
                  </span>
                </div>
              </CustomLink>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <div className="flex justify-center my-8">
        <CustomLink
          href='#AllLuxuryCollectionProducts' className="text-font15 leading-6 font-redhatRegular uppercase hover:underline text-secondarytext underline pb-2"
        >
          view all products
        </CustomLink>
      </div>
    </section >
  );
}
