import React from 'react';
import Style from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';
const StoreLayout = () => {
  return (
    <>
      <section className={Style['storelayout-section']}>
        <div className="container-1200">
          <div className={Style['heading']}>
            <h2>Our Experience Stores Layout</h2>
          </div>
        </div>
        <div className="container-1200">
          <div
            className={`${Style['services-main']} ${Style['storelayout-desktop']}`}
          >
            <div className="our-experience-slider ">
              <Swiper
                loop={true}
                navigation
                slidesPerView={4}
                spaceBetween={10}
                modules={[Navigation]}
              >
                {[1, 2, 3, 4, 5, 6].map((a, i) => (
                  <SwiperSlide key={'item' + i}>
                    <div className={Style['service-card']}>
                      <div className={Style['img-main']}>
                        <WsStaticImage
                          src={`/images/franchise/store${a}.jpg`}
                          alt="Layout"
                          width={286}
                          height={273}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="container-fluid">
          <div
            className={`${Style['services-main']} ${Style['storelayout-mobile']}`}
          >
            <div className={Style['service-card-row']}>
              {[1, 2, 3, 4, 5, 6].map((a, i) => (
                <div className={Style['service-card']} key={`item-${i}`}>
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={`/images/franchise/store${a}.jpg`}
                      alt="Layout"
                      width={286}
                      height={273}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StoreLayout;
