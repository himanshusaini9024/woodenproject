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
import { getCookie } from 'cookies-next';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import {
  hideLogin,
  showLoginModal,
  showSignUp,
} from '@/store/features/loginSlice';

interface ShopSofasizeProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ShopSofasize: React.FC<ShopSofasizeProps> = ({ data }) => {
  const dispatch = useDispatch<AppDispatch>();
  const openOffer = (e: any) => {
    e.preventDefault();
    if (!getCookie('woodenstreetUserAuthToken')) {
      dispatch(showLoginModal());
      dispatch(hideLogin());
      dispatch(showSignUp());
    }
  };
  return (
    <>
      <section className={styles.shopsofasizesection}>
        <div className="container-1240">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.shopsofasizeheading}>
                <h2>{data?.title}</h2>
                <p>{data?.subtitle}</p>
              </div>
            </div>
          </div>
          <div className={styles.shopsofasizecontant}>
            <div className="shop-sofa-size-slider">
              <Swiper
                slidesPerView={1}
                spaceBetween={12}
                navigation={true}
                breakpoints={{
                  998: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                    allowTouchMove: false,
                  },
                  1366: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                    allowTouchMove: false,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {data?.items?.map((collection: any, index: number) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={collection.url}
                      className={styles.shopsofasizecard}
                    >
                      <div className={styles.shopsofasizeimg}>
                        <Image
                          // loading="lazy"
                          src={
                            collection?.image?.includes('image/cache/')
                              ? `${imageBaseUrl}${collection?.image?.replaceAll('image/cache/', '')}`
                              : `${imageBaseUrl?.replaceAll('cache/', '')}${collection.imgSrc}`
                          }
                          alt={collection.altText}
                          width={500}
                          height={500}
                        />
                      </div>
                      <div className={styles.shopsofasizetext}>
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
      <section className={styles.seasonsection}>
        <div className="container-1240">
          <div className={styles.seasonimg}>
            <a onClick={openOffer}>
              <WsStaticImage
                quality={75}
                // loading="lazy"
                width={1827}
                height={206}
                alt=""
                src={'/images/offer/strip-furniture.jpg'}
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopSofasize;
