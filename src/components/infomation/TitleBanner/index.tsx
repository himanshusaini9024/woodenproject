import Link from 'next/link';
import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import WsStaticImage from '@/components/common/WsStaticImage';
import { decodeHTMLEntities } from '@/utils/common';
import { capitalize } from 'lodash';
import { Navigation, Pagination } from 'swiper/modules';

interface TitleBannerProps {
  items: any;
}

const TitleBanner: React.FC<TitleBannerProps> = ({ items }) => {
  return (
    <div className={`${styles.container} newarrivals`}>
      <div className={styles.arrivalinner}>
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.arrivalheading}>
              <div className={styles['head-title']}>
                {decodeHTMLEntities(
                  capitalize(items?.title !== '' ? items?.title : '')
                )}
              </div>
              <span className={styles['subtitle']}>{items.subtitle}</span>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.bannerSlider} rounded-lg`}>
        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          navigation={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          modules={[Navigation, Pagination]}
          className="mySwiper"
        >
          {items?.items?.map((item: any, index: number) => (
            <SwiperSlide key={index} >
              <div key={index} className={styles.slide} >
                <Link href={item.href} >
                  <figure>
                    <WsStaticImage
                      src={item.image}
                      alt={item.alt}
                      width={398}
                      height={597}
                      // loading="lazy"
                      quality={100}
                      sizes="100vw"
                      className='rounded-lg'
                    />
                  </figure>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TitleBanner;
