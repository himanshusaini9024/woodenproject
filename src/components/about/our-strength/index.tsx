import React from 'react';
import aboutStyle from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// import required modules
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';
const Strength = () => {
  const strengthJson = {
    title: `Our Strength: R&D`,
    titlemobile: `10,000 visitors per month in our stores and Stores are located at premium locations, which drive visibility and Brand recognition`,
    subtitle: `10,000 visitors per month in our stores and Stores are located at premium locations, which drive visibility and Brand recognition`,
    strengthVideoSrc: 'https://www.youtube.com/embed/9wRGoG6Hmho',
    strengthImages: [
      {
        imgSrc: '/images/about/ware-house-img1.jpg',
        alt: 'Warehouse 1',
      },
      {
        imgSrc: '/images/about/warehouse-img2.png',
        alt: 'Warehouse 2',
      },
      {
        imgSrc: '/images/about/warehouse-img3.jpg',
        alt: 'Warehouse 3',
      },
      {
        imgSrc: '/images/about/warehouse-img4.png',
        alt: 'Warehouse 4',
      },
      {
        imgSrc: '/images/about/warehouse-img5.jpg',
        alt: 'Warehouse 5',
      },
      {
        imgSrc: '/images/about/warehouse-img6.jpg',
        alt: 'Warehouse 6',
      },
    ],
  };
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section
          className={`${aboutStyle['section-our-strength']} ${aboutStyle['section-our-strength-active']}`}
        >
          <div className={aboutStyle['section-our-strength-top']}>
            <div className={aboutStyle['section-our-strength-top-details']}>
              <div className="container-1200">
                <div className={aboutStyle['section-our-strength-title']}>
                  <h2>{strengthJson.title}</h2>
                  <p className={aboutStyle['disc-desk']}>
                    {strengthJson.subtitle}
                  </p>
                  <p className={aboutStyle['disc-mobile']}>
                    {strengthJson.titlemobile}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className={aboutStyle['our-strength-middle']}>
            <iframe
              width="740"
              height="416"
              src={`${strengthJson.strengthVideoSrc}`}
              title="Henry 3 Seater Sofa (Velvet, Chestnut Brown) | Latest Sofa Set Designs | Woodenstreet | 2023"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
            {/* <div className={aboutStyle['strength-video']}>
              <video controls preload="none" poster="">
                <source src={strengthJson.strengthVideoSrc} type="video/mp4" />
                <track
                  src={strengthJson.strengthVideoSrc}
                  kind="subtitles"
                  srcLang="en"
                  label="English"
                />
                Your browser does not support the video tag.
              </video>
            </div> */}
          </div>
          <div
            className={`${aboutStyle['our-strength']} ${aboutStyle['our-strength-desktop']}`}
          >
            <div className="container about-swiper mx-auto">
              <Swiper
                slidesPerView={4}
                spaceBetween={12}
                navigation={true}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                <div className="container-1200 ">
                  <div className={aboutStyle['ware-house-list']}>
                    {strengthJson.strengthImages.map((data, index) => {
                      return (
                        <SwiperSlide key={index}>
                          <WsStaticImage
                            src={data.imgSrc}
                            alt={data.alt}
                            width={285}
                            height={271}
                            // loading="lazy"
                            quality={75}
                            className={aboutStyle['image-ware-slide']}
                          />
                        </SwiperSlide>
                      );
                    })}
                  </div>
                </div>
              </Swiper>
            </div>
          </div>
          <div
            className={`${aboutStyle['our-strength']} ${aboutStyle['our-strength-mobile']}`}
          >
            <div className="">
              <div className={aboutStyle['ware-house-list']}>
                {strengthJson.strengthImages.map((data, index) => {
                  return (
                    <WsStaticImage
                      key={index}
                      src={data.imgSrc}
                      alt={data.alt}
                      width={285}
                      height={271}
                      // loading="lazy"
                      quality={75}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Strength;
