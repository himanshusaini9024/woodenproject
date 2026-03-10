import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false
})
import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';

interface CustomerStoriesProps {
  data?: any;
}
const CustomerStories: React.FC<CustomerStoriesProps> = ({ data }) => {
  const items = data ?? [];
  return (
    <>
      {items?.items?.length >= 0 && (
        <section className={styles.customerstosection}>
          <div className={styles.customerstoinner}>
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.customerstoheading}>
                  <span>{data.title}</span>
                  <p>{items.description}</p>
                </div>
              </div>
            </div>
            <div className={styles.customerstocontent}>
              <div className="customer-story-slider">
                <Swiper
                  slidesPerView={1.2}
                  spaceBetween={10}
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
                            src={`/${list.product.image}`}
                            alt={list.product.alt}
                          />
                          {/* <Link
                            href={list.product.href}
                            className={styles.btnviewproduct}
                          >
                            View Product
                          </Link> */}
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
                          {/* <h5>
                            {list.userInfo} <span>{list.city}</span>
                          </h5> */}
                          <p className={styles.userInfo}>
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
              <Link href={items.href} className="viewall-link">
                View all{' '}
                <WsStaticImage
                  className="view-btn-arrow"
                  src={'/images/categories/view-all-link-arrow.svg'}
                  alt="media"
                  width={17}
                  height={17}
                />
                <WsStaticImage
                  className="view-btn-arrow-hover"
                  src={'/images/categories/view-all-link-arrow-hover.svg'}
                  alt="media"
                  width={17}
                  height={17}
                />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default CustomerStories;
