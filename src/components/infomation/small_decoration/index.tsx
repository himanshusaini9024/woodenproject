import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';

interface Item {
  url: string;
  name: string;
  startingPrice: string;
  imgSrc: string;
  altText: string;
}

interface BudgetProps {
  data: {
    title: string;
    subtitle?: string;
    items: Item[];
  };
}

// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || ''; // Ensure a fallback

const SmallDecorating: React.FC<BudgetProps> = ({ data }) => {
  return (
    <section className={styles.budgetSection}>
      <div className="container-1600">
        <div className={styles.budgetInner}>
          <p className={styles.budgetTitle}>{data.title}</p>
          {data.subtitle && (
            <p className={styles.budgetSubtitle}>{data.subtitle}</p>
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
            {/* {
              data.items.map((item, index) => (
                <SwiperSlide key={index}>
                  <Link href={item.url} key={index} passHref>
                    <figure>
                      <WsStaticImage
                        src={`/${item.imgSrc}`}
                        alt={item.altText}
                        title={item.name}
                        width={750}
                        height={650}
                        className={styles.budgetImage}
                      />
                    </figure>
                    <p className={styles['budgetText']}>{item.name}</p>
                    <p className={styles['budgetText-subtitle']}>
                      {item.startingPrice}
                    </p>
                  </Link>
                </SwiperSlide>
              ))
            } */}
            {data.items.map((item, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={item.url}
                  key={index}
                  passHref
                  className={styles['slidecard']}
                >
                  <figure>
                    <WsStaticImage
                      src={`/${item.imgSrc}`}
                      alt={item.altText}
                      title={item.name}
                      width={750}
                      height={650}
                      className={styles.budgetImage}
                    />
                  </figure>
                  <p className={styles['productName']}>{item.name}</p>
                  <p className={styles['optionTag']}>{item.startingPrice}</p>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default SmallDecorating;
