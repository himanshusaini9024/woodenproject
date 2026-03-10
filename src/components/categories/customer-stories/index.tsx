import Link from 'next/link';
import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import { Navigation } from 'swiper/modules';

interface CustomerStoriesProps {
  items?: any;
}
const CustomerStories: React.FC<CustomerStoriesProps> = ({ items }) => {
  return (
    <>
      <section className={styles.customerstosection}>
        <div className={styles.customerstoinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.customerstoheading}>
                <div style={{ fontSize: '1.3rem', lineHeight: '26px' }}>
                  {items.title}
                </div>
                <p>{items.description}</p>
              </div>
            </div>
          </div>
          <div className={styles.customerstocontent}>
            <div className="customer-story-slider">
              <Swiper
                slidesPerView={1}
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
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {items?.items?.map((list: any, index: any) => (
                  <SwiperSlide key={index}>
                    <div className={styles.customerstocard}>
                      <div className={styles.customerstoimg}>
                        <WsStaticImage
                          width={445}
                          height={386}
                          quality={75}
                          // loading="lazy"
                          src={list.product.image}
                          alt={list.product.alt}
                        />
                        <Link
                          href={list.product.href}
                          className={styles.btnviewproduct}
                        >
                          View Product
                        </Link>
                      </div>
                      <div className={styles.customerstotext}>
                        <p> {list.testimonial}</p>
                        <div className={styles.rating}>
                          <Rating
                            initialValue={Math.round(list.rating)}
                            allowFraction={true}
                            readonly
                            size={23}
                            fillColor={'#E27A34'}
                            SVGstorkeWidth={1}
                            SVGstrokeColor={'currentColor'}
                            iconsCount={Math.round(list.rating)}
                            emptyColor={'#D1D1D1'}
                          />
                        </div>
                        <p className={styles.ratingCustomer}>
                          {list.userInfo} <span>{list.city}</span>
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className={styles.viewallbtn}>
            <Link
              href={items.href}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '1rem',
                gap: '4px',
                textDecoration: 'none',
                color: '#333',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#e57200';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#333';
              }}
            >
              View all{' '}
              <svg
                width="17"
                height="17"
                viewBox="0 0 17 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ stroke: 'currentColor' }}
              >
                <path
                  d="M6.10059 3.8772L11.1006 8.87454L6.10059 13.8719"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerStories;
