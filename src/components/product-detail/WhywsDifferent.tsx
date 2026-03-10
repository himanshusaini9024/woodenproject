import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useMediaQuery } from "@react-hook/media-query";

const WhyWsDifferent = () => {
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };
  const isMobile = useMediaQuery('(max-width: 768px)');
  const features = [
    {
      id: 1,
      alt: 'Non-VOC, eco-friendly polishes for a smooth, natural, and safe finish.',
      image: '/images/product-detail/whyws-1.png',
    },
    {
      id: 2,
      alt: 'Built with premium Flexicol and hardware for lasting strength.',
      image: '/images/product-detail/whyws-2.png',
    },
    {
      id: 3,
      alt: 'Advanced joinery ensures solid, flawless construction.',
      image: '/images/product-detail/whyws-3.png',
    },
    {
      id: 4,
      alt: 'Thicker wood for extra sturdiness and a premium feel.',
      image: '/images/product-detail/whyws-4.png',
    },
    {
      id: 5,
      alt: 'Perfectly Joined',
      image: '/images/product-detail/whyws-5.png',
    },
    {
      id: 6,
      alt: 'Designed by everyday living',
      image: '/images/product-detail/whyws-6.png',
    },
    {
      id: 7,
      alt: 'Sustainable & Responsible',
      image: '/images/product-detail/whyws-7.png',
    },
    {
      id: 8,
      alt: 'Finished to perfection',
      image: '/images/product-detail/whyws-8.png',
    },
    {
      id: 9,
      alt: 'Made in india',
      image: '/images/product-detail/whyws-9.png',
    },
    {
      id: 10,
      alt: 'Trusted , Tested, timesless',
      image: '/images/product-detail/whyws-10.png',
    },
  ];

  return (
    <section className="bg-golden-gradient py-8 md:py-14 md:mb-10">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-lg md:text-3xl font-redhatRegular text-secondarytext tracking-wide md:mb-1">
          WHY WOODEN STREET ?
        </h2>
        <p className="text-secondary600 font-redhatRegular text-sm md:text-font15 tracking-wide mb-10">
          In - house craftsmanship, Premium in quality
        </p>
        {isMobile ? (
          // --- Mobile: Static grid ---
          <div className="block whitespace-nowrap overflow-auto -mr-2">
            {features.map((item) => (
              <div
                key={item.id}
                className="rounded-lg overflow-hidden inline-block mr-2 w-80"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={500}
                  height={500}
                  loading="lazy"
                  className="object-cover h-full w-full"
                />
              </div>
            ))}
          </div>
        ) : (
          // --- Desktop/Tablet: Swiper ---
          <Swiper
            slidesPerView={4}
            spaceBetween={12}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
          >
            {features.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="rounded-lg overflow-hidden transition-all duration-300">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={500}
                    height={500}
                    onContextMenu={handleContextMenu}
                    className="object-cover h-full w-full"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default WhyWsDifferent;
