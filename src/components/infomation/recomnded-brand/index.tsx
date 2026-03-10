import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SeatingEssentialProps {
  items: any;
}
const RecommendedBrands: React.FC<SeatingEssentialProps> = ({ items }) => {
  return (
    <>
      <section className={styles.shopsofasizesection} style={items.style}>
        <div className="container-fluid">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.shopsofasizeheading}>
                <p className={styles['title']}>{items.title}</p>
                <p className={styles['sub-title']}>{items?.description}</p>
              </div>
            </div>
          </div>
          <div className={styles.shopsofasizecontant}>
            <div className="shop-sofa-size-slider">
              <Swiper
                slidesPerView={1}
                spaceBetween={12}
                navigation={true}
                modules={[Navigation]}
                breakpoints={{
                  998: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                    allowTouchMove: false,
                  },
                  1366: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                    allowTouchMove: false,
                  },
                }}
              >
                {items?.items?.map((collection: any, index: number) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={collection.href}
                      className={styles.shopsofasizecard}
                    >
                      <div className={styles.shopsofasizeimg}>
                        <figure>
                          <WsStaticImage
                            quality={100}
                            src={collection?.image}
                            alt={collection.alt}
                            width={500}
                            height={500}
                            // loading="lazy"
                            sizes="100vw"
                          />
                        </figure>
                      </div>
                      <div className={styles.shopsofasizetext}>
                        <WsStaticImage
                          quality={100}
                          src={collection?.brandImage}
                          alt={collection.alt}
                          width={218}
                          height={124}
                          // loading="lazy"
                          sizes="100vw"
                        />
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RecommendedBrands;
