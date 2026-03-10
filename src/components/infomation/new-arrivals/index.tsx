import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import { capitalize, decodeHTMLEntities } from '@/utils/common';

interface NewArrivalsProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const NewArrivals: React.FC<NewArrivalsProps> = ({ data }) => {
  return (
    <section className={styles.arrivalsection}>
      <div className="container-1600">
        <div className="wdRow">
          <div className="wdCol-lg-12">
            <div className={styles.arrivalheading}>
              <p className={styles['title']}>
                {decodeHTMLEntities(capitalize(data?.title ?? ''))}
              </p>
              <p className={styles['sub-title']}>
                {data.subtitle ?? 'Shop Before They Become Old'}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.arrivalcontent}>
          <div className="new-arrivals-slider">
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
              {data?.items?.map((popsofa: any, index: number) => (
                <SwiperSlide key={index}>
                  <Link href={popsofa.url} className={styles.arrivalcard}>
                    <figure>
                      <Image
                        src={`${imageBaseUrl}${popsofa.image?.replaceAll('image/cache/', '')}`}
                        alt={popsofa.altText}
                        title={popsofa.name}
                        width={500}
                        height={500}
                        // loading="lazy"
                      />
                    </figure>
                    <p className={styles['product-name']}>{popsofa.name}</p>
                    <p className={styles['prices']}>
                      {popsofa.price}{' '}
                      <del className={styles.offPrice}>{popsofa.offPrice}</del>
                      <span className={styles.discountoff}>
                        {popsofa.discount}
                      </span>
                    </p>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
