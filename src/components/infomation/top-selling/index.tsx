import React from 'react';
import styles from './style.module.scss';
// import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import { capitalize } from '@/utils/common';
import WsImage from '@/components/common/WsImage';

interface TopSellingProps {
  data: any;
}
// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const TopSelling: React.FC<TopSellingProps> = ({ data }) => {
  return (
    <>
      <section className={styles.arrivalsection}>
        <div className={styles.arrivalinner}>
          <div className="container-1240">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.arrivalheading}>
                  <div className={styles['head-title']}>
                    {capitalize(data.title)}
                  </div>
                  <p>{data.subtitle ?? 'These Sell Like Hot Cakes'}</p>
                </div>
              </div>
            </div>
            <div className={styles.arrivalcontent}>
              <div className="new-arrivals-slider">
                <Swiper
                  slidesPerView={1.4}
                  spaceBetween={10}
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
                      slidesPerView: 4,
                      spaceBetween: 10,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {data?.items?.map((popsofa: any, index: number) => (
                    <SwiperSlide key={index}>
                      <Link href={popsofa.url} className={styles.arrivalcard}>
                        <div className={styles.arrivalimg}>
                          <figure>
                            <WsImage
                              src={`${popsofa.image.replaceAll('image/', '')}`}
                              alt={popsofa.altText}
                              title={popsofa.name}
                              width={500}
                              height={500}
                              // loading="lazy"
                              quality={100}
                              sizes="100vw"
                            />
                          </figure>
                        </div>
                        <div className={styles.arrivaltext}>
                          <p className={styles.name}>{popsofa.name}</p>
                          <div className={styles['price']}>
                            {popsofa.price}{' '}
                            <del className={styles.offprice}>
                              {popsofa.offPrice}
                            </del>
                            <span className={styles.discountoff}>
                              {' '}
                              {popsofa.discount}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TopSelling;
