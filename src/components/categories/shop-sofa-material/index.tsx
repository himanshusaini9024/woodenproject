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
import WsStaticImage from '@/components/common/WsStaticImage';

interface ShopSofamaterialProps {
  data: any;
  showOffer?: boolean;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ShopSofamaterial: React.FC<ShopSofamaterialProps> = ({
  data,
  showOffer,
}) => {
  return (
    <>
      <section className={styles.shopsofamaterialsection}>
        <div className={styles.shopsofamaterialinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.shopsofamaterialheading}>
                <h2>{data?.title}</h2>
                <p>{data?.subtitle ?? ''}</p>
              </div>
            </div>
          </div>
          <div className={styles.shopsofamaterialcontent}>
            <div className="shop-sofa-size-slider">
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
                {data?.items?.map((collection: any, index: number) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={collection.url}
                      className={styles.shopsofamaterialcard}
                    >
                      <div className={styles.shopsofamaterialimg}>
                        <Image
                          className="lazy loaded"
                          src={`${imageBaseUrl?.replaceAll('cache/', '')}${collection.imgSrc}`}
                          alt={collection.altText}
                          width={500}
                          height={500}
                          data-was-processed="true"
                        />
                      </div>
                      <div className={styles.shopsofamaterialtext}>
                        <h4>{collection.name}</h4>
                        <p>{collection.startingPrice}</p>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
      {!showOffer && (
        <section className={styles.seasonsection}>
          <div className={styles.seasoninner}>
            <div className="container-1600">
              <div className={styles.seasonimg}>
                <a onClick={(e: any) => e.preventDefault()}>
                  <WsStaticImage
                    quality={75}
                    // loading="lazy"
                    width={1827}
                    height={206}
                    alt=""
                    src="/images/home-new1/emi-banner-new.jpg"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ShopSofamaterial;
