import React, { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { getCookie } from 'cookies-next';
import { Navigation } from 'swiper/modules';
import { AppDispatch } from '@/store';
import { getFastUpdate } from '@/store/features/commonSlice';
import {
  getStoreLocation,
  getStoresPincode,
} from '@/store/features/storeLocationSlice';

interface OtherStoreProps {
  stores?: any;
  city?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const OtherStore: React.FC<OtherStoreProps> = () => {
  const [pin, setPin] = useState('');
  const swiperRef: any = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const [stores, setStores] = useState<any[]>([]);
  const isFastUpdate = useSelector(getFastUpdate);
  const store = useSelector(getStoresPincode);
  useEffect(() => {
    const pin = getCookie('pincode');
    if (pin) fetchStore(pin);
    else getFromFast();
  }, [store]);
  useEffect(() => {
    if (isFastUpdate) getFromFast();
  }, [isFastUpdate]);
  const getFromFast = () => {
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      const espJson = JSON.parse(exp);
      const pin = getCookie('pincode');
      if (!pin || pin !== espJson?.pincode) fetchStore(espJson.pincode);
    }
  };
  const fetchStore = async (pin: string) => {
    try {
      const res = await dispatch(getStoreLocation({ pin, isCity: true }));
      if (res?.payload?.length > 0) {
        setPin(pin);
        const sorted = res?.payload.sort(
          (a: any, b: any) => a.information_id - b.information_id
        );
        setStores(sorted);
      }
    } catch (error) {
      console.error('handleSubmit ~ error:', error);
    }
  };

  const slideNextThree = () => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      const { activeIndex, slides } = swiper;
      const totalSlides = slides.length;

      const nextIndex = (activeIndex + 3) % totalSlides;
      swiper.slideTo(nextIndex);
    }
  };

  const slidePrevThree = () => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      const { activeIndex, slides } = swiper;
      const totalSlides = slides.length;
      const prevIndex = (activeIndex - 3 + totalSlides) % totalSlides;
      swiper.slideTo(prevIndex);
    }
  };
  const getImageUrl = (imageUrl: any) => {
    const imagePath = `${imageBaseUrl?.replace('cache/', '')}${imageUrl?.replaceAll(' ', '%20')}`;
    return !imageUrl?.toLowerCase().includes('opening')
      ? imagePath
      : '/images/store/fur-store-17.jpg';
    // `${imageBaseUrl}${addCoordinatesToImagePath(imageUrl.replaceAll(' ', '%20'), 810, 702)}`
  };

  return (
    <>
      {pin ? (
        <section className={styles['other-store-section']}>
          <div className={styles['other-store-innre']}>
            <div className="container-fluid">
              <div className="wdRow">
                <div className="wdCol-12">
                  <div className={styles['heading']}>
                    <h2>Nearby Stores</h2>
                  </div>
                </div>
              </div>
              <div className={styles['other-store-content']}>
                <div className="slider-arrow-outside other-store-slider ">
                  <Swiper
                    slidesPerView={1.9}
                    spaceBetween={10}
                    loop={false}
                    navigation={true}
                    onNavigationNext={slideNextThree}
                    onNavigationPrev={slidePrevThree}
                    breakpoints={{
                      768: {
                        slidesPerView: 4,
                        spaceBetween: 14,
                      },
                    }}
                    modules={[Navigation]}
                    className="mySwiper"
                    onSwiper={(swiper) => {
                      swiperRef.current = swiper;
                    }}
                  >
                    {stores?.map((store: any, index: number) => (
                      <SwiperSlide key={index}>
                        <Link
                          href={store?.url}
                          className={styles['other-store-card']}
                        >
                          <div className={styles['other-store-img']}>
                            <Image
                              className="lazy loaded"
                              src={getImageUrl(
                                store?.mid1_banner_image?.[0]?.image
                              )}
                              alt={
                                store?.mid1_banner_image?.[0].alt ||
                                store?.mid1_banner_image?.[0].title
                              }
                              title={store.title}
                              width={365}
                              height={258}
                              data-was-processed="true"
                            />
                          </div>
                          <div className={styles['other-store-text']}>
                            <p>{store?.title}</p>
                            <Link
                              href={store?.url}
                              className={styles['view-detail-link']}
                            >
                              View Details
                            </Link>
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
      ) : (
        <></>
      )}
    </>
  );
};

export default OtherStore;
