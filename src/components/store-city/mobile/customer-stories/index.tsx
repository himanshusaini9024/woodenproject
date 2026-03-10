import React from 'react';
import styles from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import WsImage from '@/components/common/WsImage';

interface CustomerStoriesProps {
  data?: any;
  title?: string;
  lead?: string;
  slides?: any;
}

const CustomerStories: React.FC<CustomerStoriesProps> = ({ title }) => {
  const reviews = [
    {
      imageUrl: 'data/16653951291654949046.IMG-20220611-WA0014+(1).jpg',
      reviewText:
        'I was looking for a wooden dressing unit with stool for my new house, and couldn’t find the one a suitable and satisfying match. On a friend’s recommendation I checked out Wooden Street and to my surprise, I found a wonderful option.',
      reviewerName: 'Pratiksha Chauhan, Mumbai',
      reviewerLocation: 'Mumbai Sotore',
      alt: 'Mumbai Sotore',
    },
    {
      imageUrl: 'data/16653951291654949046.IMG-20220611-WA0014+(1).jpg',
      reviewText:
        'I was looking for a wooden dressing unit with stool for my new house, and couldn’t find the one a suitable and satisfying match. On a friend’s recommendation I checked out Wooden Street and to my surprise, I found a wonderful option.',
      reviewerName: 'Pratiksha Chauhan, Mumbai',
      reviewerLocation: 'Mumbai Sotore',
      alt: 'Mumbai Sotore',
    },
    {
      imageUrl: 'data/16653951291654949046.IMG-20220611-WA0014+(1).jpg',
      reviewText:
        'I was looking for a wooden dressing unit with stool for my new house, and couldn’t find the one a suitable and satisfying match. On a friend’s recommendation I checked out Wooden Street and to my surprise, I found a wonderful option.',
      reviewerName: 'Pratiksha Chauhan, Mumbai',
      reviewerLocation: 'Mumbai Sotore',
      alt: 'Mumbai Sotore',
    },
  ];

  return (
    <>
      <section className={styles['customer-story-section']}>
        <div className={styles['customer-inner']}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles['customer-heading']}>
                <h2>{title ? title : 'Customer Stories'}</h2>
                {/* <p>{lead ? lead : 'Happy Words of our Happy Customers'}</p> */}
              </div>
            </div>
          </div>
          <div className={styles['cutomer-content']}>
            <div className="store-costomer-slider">
              <Swiper
                slidesPerView={1.3}
                spaceBetween={17}
                className="mySwiper"
                breakpoints={{
                  576: {
                    slidesPerView: 1.6,
                    spaceBetween: 17,
                  },
                  768: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                  },
                }}
              >
                {reviews.map((review, index) => (
                  <SwiperSlide key={index}>
                    <div className={styles['customer-card']}>
                      <div className={styles['customer-img']}>
                        <figure>
                          <WsImage
                            customerLoader={false}
                            width={445}
                            height={386}
                            quality={75}
                            // loading="lazy"
                            src={review.imageUrl}
                            alt={review.alt}
                          />
                        </figure>
                        <a
                          className={styles['btn-view-product']}
                          target="_blank"
                        >
                          View Product Detail
                        </a>
                      </div>
                      <div className={styles['customer-text']}>
                        <h5>
                          {review.reviewerName}{' '}
                          <span>{review.reviewerLocation}</span>
                        </h5>
                        <p> {review.reviewText}</p>
                      </div>
                    </div>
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

export default CustomerStories;
