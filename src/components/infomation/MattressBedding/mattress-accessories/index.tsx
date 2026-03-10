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

// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const MattressAccessories: React.FC = () => {
  const data = {
    title: 'Mattress Accessories',
    subtitle:
      'Double the Comfort and Durability of the Mattress with Accessories',
    items: [
      {
        type: 'Mattress Protectors',
        options: '50+ Options',
        starting_price: '₹599',
        image:
          'cache/data/URBAN+BED/22-6/urbanbed-waterproof-ultrafresh-treated-240-gsm-polycotton-single-size-72-30-inch/1-750x650.jpg',
        link: 'mattress-protectors',
      },
      {
        type: 'Mattress Toppers',
        options: '40+ Options',
        starting_price: '₹2,151',
        image:
          'cache/data/URBAN+BED/22-6/urbanbed-swirl-gel-soft-orthopaedic-memory-foam-mattress-topper-single-size-72-36-inch/1-750x650.jpg',
        link: 'mattress-toppers',
      },
      {
        type: 'Pillows',
        options: '60+ Options',
        starting_price: '₹249',
        image:
          'cache/data/hosta+homes/ultra-soft-blue-line-printed-cotton-fabric-filled-pillow-set-of-2-17-27-inch/1-810x702.jpg',
        link: 'pillow',
      },
      {
        type: 'Bed Wedges',
        options: '40+ Options',
        starting_price: '₹1,299',
        image:
          'cache/data/urban-bed/memory-foam-small-size-orthopaedic-wedge-pillow-18-x-18-inches/updated/UB-1-810x702.jpg',
        link: 'wedge-pillow',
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
                  <p className={styles['sub-title']}>{data.subtitle}</p>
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
                          <p className={styles.name}>{popsofa.type}</p>
                          <div className={styles['price']}>
                            {popsofa.options} | Starting From{' '}
                            {popsofa.starting_price}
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

export default MattressAccessories;
