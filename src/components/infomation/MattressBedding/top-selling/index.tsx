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
import { capitalize, decodeHTMLEntities } from '@/utils/common';
import WsImage from '@/components/common/WsImage';

interface TopSellingProps {
  data?: any;
}
// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const TopSelling: React.FC<TopSellingProps> = () => {
  const data = {
    title: 'Top Selling Mattress',
    subtitle: '',
    items: [
      {
        name: 'Sleepyhead Original 3 Layered Medium Firm Orthopedic Memory Foam Mattress (5 inch, Queen Size, 78 x 60)',
        image:
          'cache/data/mattress/Sleepyhead+Mattress/sleepyhead-original-3-layered-medium-firm-orthopedic-memory-foam-mattress-5-inch-queen-size-78-60/1-5-810x702.jpg',
        price: '₹9,199',
        originalPrice: '₹15,999',
        discount: '40% OFF',
        rating: 4.5,
        link: 'sleepyhead-original-3-layered-medium-firm-orthopedic-memory-foam-mattress-5-inch-queen-size-78-60',
      },
      {
        name: 'LiveIn 2 in 1 Reversible Foam Mattress (5 inch, Queen, 78 x 60)',
        image:
          'cache/data/mattress/duroflex/livein-2-in-1-reversible-foam-mattress-5-inch-single-72-30/new-images/1-810x702.jpg',
        price: '₹9,599',
        originalPrice: '₹13,199',
        discount: '27% OFF',
        rating: 4.5,
        link: 'livein-2-in-1-reversible-foam-mattress-5-inch-queen-78-60',
      },
      {
        name: 'Sleepyhead Flip Dual Sided High Density Foam Mattress (5 inch, King Size, 78 x 72)',
        image:
          'cache/data/mattress/Sleepyhead+Mattress/sleepyhead-flip-dual-sided-high-density-foam-mattress-5-inch-king-size-78-72/3-4-810x702.jpg',
        price: '₹9,199',
        originalPrice: '₹14,299',
        discount: '36% OFF',
        rating: 4.5,
        link: 'sleepyhead-flip-dual-sided-high-density-foam-mattress-5-inch-king-size-78-72',
      },
      {
        name: 'Penguin DreamLux High Density HR Foam Mattress (6 inch, Queen Size, 78 x 60)',
        image:
          'cache/data/mattress/updated/ortho-memory-mattress/updated/single/6-inch/updated/dreamlux+updated/1-750x650.jpg',
        price: '₹13,489',
        originalPrice: '₹16,589',
        discount: '19% OFF',
        rating: 4.5,
        link: 'penguin-dreamlux-high-density-hr-foam-mattress-6-inch-queen-size-78-x-60',
      },
      {
        name: 'GetRest® Adapt 5"- Ortho 4-layered Cooling Memory Foam Mattress with Biocrystal ® Stress Relief Tech',
        image: 'cache/data/GetRest/new-lisiting/Adapt/1-810x702.jpg',
        price: '₹12,479',
        originalPrice: '₹20,458',
        discount: '39% OFF',
        rating: 4.5,
        link: 'getrest-adapt-5-ortho-4-layered-cooling-5-inch-single-size-75-x-30',
      },
    ],
  };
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
                  <p>{data.subtitle}</p>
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
                      slidesPerView: 3,
                      spaceBetween: 10,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {data?.items?.map((popsofa: any, index: number) => (
                    <SwiperSlide key={index}>
                      <Link href={popsofa.link} className={styles.arrivalcard}>
                        <div className={styles.arrivalimg}>
                          <figure>
                            <WsImage
                              src={decodeHTMLEntities(popsofa.image)}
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
                              {popsofa.originalPrice}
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
