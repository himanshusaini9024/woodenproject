import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '@/store';
// import { getCustomerStories } from '@/store/features/customerStories';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
interface HappyWordsProps {
  data?: any;
  title?: string;
  lead?: string;
  slides?: any;
}

interface CustomerReviewProps {
  review: any;
}

const Story: React.FC<CustomerReviewProps> = ({ review }) => {
  return (
    <div className={styles['happyword-card']}>
      <div className={styles['happyword-img']}>
        <Image
          width={292}
          height={203}
          quality={100}
          // loading="lazy"
          src={review.image}
          alt={review.altText}
          className='w-auto h-auto'
        />
        <Link
          href={review.productLink}
          className={styles['btn-view-product']}
          target="_blank"
        >
          View Product Detail
        </Link>
      </div>
      <div className={styles['happyword-text']}>
        {/* <h3>{review.productName}</h3> */}
        <p> {review.reviewText}</p>
        <div className={styles.rating}>
          <Rating
            initialValue={Math.round(review.rating)}
            allowFraction={true}
            readonly
            size={23}
            fillColor={'#E27A34'}
            SVGstorkeWidth={1}
            SVGstrokeColor={'currentColor'}
            iconsCount={Math.round(review.rating)}
            emptyColor={'#D1D1D1'}
          />
          {/* {Array.from({ length: review.rating }, (_, index) => (
                                    <span key={index} ></span>
                                ))} */}
        </div>
        <p className={styles.customerName}>
          {review.customerName} <span>{review.location}</span>
        </p>
      </div>
    </div>
  );
};

const HappyWords: React.FC<HappyWordsProps> = ({ title, lead }) => { 
  const reviews = [
    {
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/1608554254hotel+bed-max-337.jpg`,
      altText: 'hotel furniture',
      productLink: '/product/morse-king-size-bed-honey-finish',
      reviewText:
        'I had very unique experience when I bought the needful furniture from woodenstreet. Their customization facility really helped me choose the furniture according the homestay I have opened. The units like beds and benches really fits into the decor and brings a class to my home.',
      rating: 5,
      customerName: 'Mahendra Pujari',
      location: 'Ahmedabad',
    },
    {
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/1608554651hotel+sofa+set-max-337.jpg`,
      altText: 'hotel furniture online',
      productLink: '/product/berlin-fabric-sofa-set-indigo-ink',
      reviewText:
        'We opened the hotel and very next day our furniture arrived on the door step, impressed with such on time delivery. Material quality for all the products is amazing and feels premium. The home decor items like wall paintings, mirrors and artificial flowers completely changed the look of my hotel reception.',
      rating: 5,
      customerName: 'Mohit Taldar',
      location: 'Bangalore',
    },
    {
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/1608554812hotel+dining+table-max-337.jpg`,
      altText: 'hotel furniture',
      productLink:
        '/product/adolph-6-seater-dining-set-with-bench-honey-finish',
      reviewText:
        'Though we ordered in bulk, but they didn’t upset us. The furniture was up to the mark, a expected. Wood quality for the table and lounge chairs is premium and flaunts the decor of every hotel room. Coffee tables really surprised us with the built quality, which was sturdy and strong.',
      rating: 5,
      customerName: 'Wasim Khan',
      location: 'Hyderabad',
    },
  ];

  return (
    <>
      <section className={styles['happyword-section']}>
        <div className={styles['happyword-inner']}>
          <div className="container-1240">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles['happyword-heading']}>
                  <div className={styles['happyword-title']}>
                    {title ? title : 'Customer Stories'}
                  </div>
                  <p>{lead ? lead : 'They love us because....'}</p>
                </div>
              </div>
            </div>
            <div className={styles['happyword-content']}>
              <div className="happywordslider">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={12}
                  // navigation={true}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                    },
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                    1300: {
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {reviews.map((review, index) => (
                    <SwiperSlide key={index}>
                      <Story review={review} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className={styles.viewallbtn}>
              <Link
                href="/customer-stories"
                className="viewall-link"
                target="_blank"
              >
                View all
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.10059 3.8772L11.1006 8.87454L6.10059 13.8719"
                    stroke="#515151"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HappyWords;
