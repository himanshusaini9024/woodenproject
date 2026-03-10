import React from 'react';
import careerStyle from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';
const CoreValue = () => {
  const values = [
    {
      imgSrc: '/images/about/core-value-img-1.png',
      altText: 'Core Value 1',
    },
    {
      imgSrc: '/images/about/core-value-img2.png',
      altText: 'Core Value 2',
    },
    {
      imgSrc: '/images/about/core-value-img3.png',
      altText: 'Core Value 3',
    },
    {
      imgSrc: '/images/about/core-value-img-1.png',
      altText: 'Core Value 4',
    },
  ];
  return (
    <div className={careerStyle.mainWrapper}>
      <section
        className={`${careerStyle.sectionCoreValue} ${careerStyle.coveValueActive}`}
      >
        <div className="container-1200">
          <div className={careerStyle.sectionCoreValueTitle}>
            <h2>Woodenstreet Core Values</h2>
          </div>
          <div className={careerStyle.sectionCoreValueSlider}>
            <Swiper
              slidesPerView={3}
              spaceBetween={12}
              navigation={true}
              breakpoints={{
                640: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 12,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 12,
                },
              }}
              modules={[Navigation]}
              className="mySwiper"
            >
              {values.map((val, index) => (
                <SwiperSlide key={index}>
                  <div className={careerStyle.card}>
                    <WsStaticImage
                      src={val.imgSrc}
                      alt={val.altText}
                      width={375}
                      height={375}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoreValue;
