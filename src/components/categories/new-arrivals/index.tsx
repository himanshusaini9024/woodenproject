import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsImage from '@/components/common/WsImage';

interface NewArrivalsProps {
  data: any;
}
const NewArrivals: React.FC<NewArrivalsProps> = ({ data }) => {
  return (
    <>
      <section className={styles.arrivalsection}>
        <div className={styles.arrivalinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.arrivalheading}>
                <h2>New Arrivals</h2>
                <p>Shop Before They Become Old</p>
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
                      <div className={styles.arrivalimg}>
                        <WsImage
                          src={popsofa.image}
                          // src={`${imageBaseUrl}${popsofa.image?.replaceAll('image/cache/', '')}`}
                          alt={popsofa.altText}
                          title={popsofa.name}
                          width={500}
                          height={500}
                        />
                      </div>
                      <div className={styles.arrivaltext}>
                        <p className={styles['product-name']}>{popsofa.name}</p>
                        <p className={styles['price']}>
                          {popsofa.price}{' '}
                          <del className={styles.offPrice}>
                            {popsofa.offPrice}
                          </del>
                          <span className={styles.discountoff}>
                            {popsofa.discount}
                          </span>
                        </p>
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

export default NewArrivals;
