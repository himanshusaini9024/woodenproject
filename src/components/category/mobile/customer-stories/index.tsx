import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface CustomerStoriesProps {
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
    <div className={styles['customer-card']}>
      <div className={styles['customer-img']}>
        <Image
          width={445}
          height={386}
          quality={75}
          // loading="lazy"
          src={review.imageUrl}
          alt={review.productName}
        />
        <a className={styles['btn-view-product']} target="_blank">
          View Product Detail
        </a>
      </div>
      <div className={styles['customer-text']}>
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
        </div>
        <p className={styles.reviewerName}>
          {review.reviewerName} <span>{review.reviewerLocation}</span>
        </p>
        <a className={styles['product-link']}>View Product</a>
      </div>
    </div>
  );
};

const CustomerStories: React.FC<CustomerStoriesProps> = ({ title, lead }) => {
  const reviews = [
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/16653951291654949046.IMG-20220611-WA0014+(1).jpg`,
      productName: 'Winster Wooden Sofa Set',
      productUrl: '/product/winster-wooden-sofa-set-honey-teal-aqua-marine',
      reviewText:
        'My father-in-law sent me the link to this website. And he suggested I purchase the Marriott sofa set. I researched for a while and then ordered it for my home. Its design and quality are the greatest of all the other sofa sets I explored in the market. Its seats are so comfortable that we spend most of our day chilling on the sofa. Also, I will suggest everyone buy this sofa set design today.',
      rating: 5,
      reviewerName: 'PAPIYA BOSE',
      reviewerLocation: 'Noida',
    },
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/1607419857Janet+6+Seater+Dining+Table+Set+With+Bench+(Honey+Finish).jpg`,
      productName: 'McBeth Compact 4 Seater Dining Set with Bench',
      productUrl: '/product/mcbeth-compact-4-seater-dining-set-with-bench',
      reviewText:
        'This dining table was exactly the one that I was looking for. I loved the design of this dining set. The seats of the chairs are plush and comfortable. Also, the delivery person was quite kind and cooperative. I am happy to have it in my home.',
      rating: 4,
      reviewerName: 'Ritesh Kumar Gupta',
      reviewerLocation: 'Hyderabad',
    },
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/16653940551656867703.IMG-20220703-WA0126+(2).jpg`,
      productName: 'Adolph Bed (Honey Finish)',
      productUrl: '/product/adolph-bed-honey-finish',
      reviewText:
        'My bedroom looks complete with this bed. The quality is excellent, and also the packaging done was quite well..Everyone in my family also adored its design and quality. It was a great shopping experience, and I would gladly purchase from here again.',
      rating: 4,
      reviewerName: 'Gowri Sundeep',
      reviewerLocation: 'HYDERABAD',
    },
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/15908604773.jpg`,
      productName: 'Aldean 3 Seater Fabric Sofa (Indigo Ink)',
      productUrl: '/product/aldean-3-seater-fabric-sofa-indigo-ink',
      reviewText:
        'The facility of customization is one of the main reasons for me to shop at this furniture store. I am very happy with the price and quality of the products they offered for my living and bedroom. WoodenStreet helped me to create a perfect theme in my home. Highly Recommended!',
      rating: 5,
      reviewerName: 'Mr. Kaushik Dutta',
      reviewerLocation: 'Bangalore',
    },
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/16653956641650714728.5DB86BD9-09D4-4456-926E-F28B99AA0309.jpeg`,
      productName: 'Joan Lounge Chair (Cream Blossom)',
      productUrl: '/product/joan-lounge-chair-cream-blossom',
      reviewText:
        'These lounge chairs look amazing in my living room! The design is just unique and appealing and it goes well with my wall color. I’ll definitely recommend Wooden street! Happy to Shop!',
      rating: 4,
      reviewerName: 'Sharian Mukherji',
      reviewerLocation: 'Delhi',
    },
    {
      imageUrl: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}data/16653936241655201680.IMG_20220614_095209.jpg`,
      productName: 'Frodo Study Table cum Shelf',
      productUrl: '/product/frodo-study-table-cum-shelf',
      reviewText:
        'My kids loved this study table a lot. It is the Best in design and top-class in quality. The product seems the exact as shown on the website. Thanks',
      rating: 4,
      reviewerName: 'Sharian Mukherji',
      reviewerLocation: 'Delhi',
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
                <p>{lead ? lead : 'Happy Words of our Happy Customers'}</p>
              </div>
            </div>
          </div>
          <div className={styles['cutomer-content']}>
            <div className="cutomer-slider">
              <Swiper
                slidesPerView={1.1}
                spaceBetween={10}
                className="mySwiper"
                breakpoints={{
                  480: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },

                  640: {
                    slidesPerView: 2.6,
                    spaceBetween: 10,
                  },
                }}
              >
                {reviews.map((review, index) => (
                  <SwiperSlide key={index}>
                    <Story review={review} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles['more-category']}>
                <CustomLink
                  href="/home-furnishing"
                  className={`${styles['view-all-btn']} btn view-all-btn view-cutr-story`}
                >
                  View More
                  <WsStaticImage
                    src={'/images/home-new1/ArrowRight.svg'}
                    alt="ArrowRight"
                    width={24}
                    height={20}
                  />
                </CustomLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomerStories;
