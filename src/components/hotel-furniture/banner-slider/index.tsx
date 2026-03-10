import React from 'react';
import BannerForm from '../requestQuote/BannerForm';
import useIsMobile from '@/hooks/useMediaQuery';

const bannerSlides = [
  {
    desktop: '/images/hotel-furniture/banner-new1.jpg',
    mobile: '/images/hotel-furniture/banner-mobile.jpg',
    alt: 'Hotel Furniture Banner',
  },
];

const BannerSlider = () => {
  const isMobile = useIsMobile();
  const currentSlide = bannerSlides[0];

  return (
    <section className='bannerSliderSection mt-16 md:mt-0'>
      <div
        className='hotel-furniture-bannerSlider p-0 bg-cover bg-center bg-no-repeat'
        style={{
          backgroundImage: `url(${isMobile ? currentSlide.mobile : currentSlide.desktop})`,
        }}
      >
        <div className='container-fluid mx-auto'>
          <div className='relative h-[300px] md:h-[650px] w-full'>
            {/* Optional overlay or gradient */}
            <BannerForm isModal={false} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSlider;
