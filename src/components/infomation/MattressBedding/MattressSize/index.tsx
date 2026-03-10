import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import Image from 'next/image';

const SmallDecorating: React.FC = () => {
  const data = {
    title: 'Choose the Mattress by Size',
    subtitle:
      'Perfect your choice of mattress size with Us for a comfy deep sleep',
    items: [
      {
        url: 'single-bed-mattress',
        imageSrc: '/images/matters/single-size-m.png',
        altText: 'Single Mattresses',
        title: 'Single Mattresses',
        options: '65+ Options',
      },
      {
        url: 'queen-size-mattress',
        imageSrc: '/images/matters/queen-size-m.png',
        altText: 'Queen Size Mattresses',
        title: 'Queen Size Mattresses',
        options: '150+ Options',
      },
      {
        url: 'king-size-mattress',
        imageSrc: '/images/matters/king-size-m.png',
        altText: 'King Size Mattresses',
        title: 'King Size Mattresses',
        options: '70+ Options',
      },
      {
        url: 'double-bed-mattress',
        imageSrc: '/images/matters/double-size-m.png',
        altText: 'Double Size Mattresses',
        title: 'Double Size Mattresses',
        options: '60+ Options',
      },
    ],
  };
  return (
    <section className={styles.budgetSection}>
      <div className="container-1200">
        <div className={styles.budgetInner}>
          <p className={styles.budgetTitle}>{data.title}</p>
          {data.subtitle && (
            <p className={styles['budgetSubtitle']}>{data.subtitle}</p>
          )}
        </div>
        {/* Items Grid */}
        <div className={styles.budgetGrid}>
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
            {data.items.map((item, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={item.url}
                  key={index}
                  passHref
                  className={styles['slidecard']}
                >
                  <figure>
                    <Image
                      src={`${item.imageSrc}`}
                      alt={item.altText}
                      title={item.title}
                      width={750}
                      height={650}
                      className={styles.budgetImage}
                    />
                  </figure>
                  <p className={styles['productName']}>{item.title}</p>
                  <p className={styles['optionTag']}>{item.options}</p>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className={styles['btn-block']}>
        <Link href="mattress-buying-guide" className={styles['buying-guide']}>
          Mattress Buying Guide
        </Link>
      </div>
    </section>
  );
};

export default SmallDecorating;
