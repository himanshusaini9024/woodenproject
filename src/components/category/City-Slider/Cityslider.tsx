import React, { useEffect, useRef, useState } from 'react';
import { getCookie } from 'cookies-next';
import { useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import styles from './style.module.scss';
import { Navigation } from 'swiper/modules';
import WsImage from '@/components/common/WsImage';
import { calculateDistance } from '@/utils/common';
import { getFastUpdate } from '@/store/features/commonSlice';
import { getStoresPincode } from '@/store/features/storeLocationSlice';
import CustomLink from '@/components/CustomLink';
interface CitysliderProps {
  stores?: any;
  city?: any;
}
const Cityslider: React.FC<CitysliderProps> = () => {
  const [pin, setPin] = useState('');
  const [city, setCity] = useState('');
  const swiperRef: any = useRef(null);
  const isFastUpdate = useSelector(getFastUpdate);
  const [stores, setStores] = useState<string[]>([]);
  const store = useSelector(getStoresPincode);
  useEffect(() => {
    const pin = getCookie('pincode');
    if (pin) setLocations();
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
      if (!pin || pin !== espJson?.pincode) setLocations(); //fetchStore(espJson.pincode);
    }
  };
  const setLocations = () => {
    const city = getCookie('city');
    const pin = getCookie('pincode');
    if (pin && city && localStorage.location) {
      const location = JSON.parse(localStorage.location);
      if (location?.length > 0) {
        setPin(location[0].pincode);
        setCity(location[0].city);
        setStores(location);
      }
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
  const getDistance = (loc: any) => {
    try {
      let distance = loc?.distance;
      if (!distance) {
        if (
          loc?.latitude?.length > 0 &&
          loc.longitude?.length > 0 &&
          loc?.wlat?.length > 0 &&
          loc.wlong?.length > 0
        ) {
          distance = calculateDistance(
            loc.latitude,
            loc.longitude,
            loc.wlat,
            loc.wlong
          );
        }
      }
      if (distance)
        return (
          <span className={styles['distance-tag']}>
            Approx {distance} km away
          </span>
        );
    } catch (error) {
      console.error('getDistance Error: ', error);
    }
    return <></>;
  };

  return (
    <>
      {pin !== '' ? (
        <div className={styles['cityslider-section']}>
          <div className="container-1200 mx-sm-0">
            <h3 className={styles['title']}>STORES IN {city ?? ''}</h3>
            <div className={styles['customer_story_detail']}>
              <Swiper
                loop={true}
                navigation
                slidesPerView={3}
                spaceBetween={15}
                modules={[Navigation]}
                onNavigationNext={slideNextThree}
                onNavigationPrev={slidePrevThree}
                className="mySwiper"
              >
                {stores?.map((store: any, i: number) => (
                  <SwiperSlide key={'slider' + i}>
                    <div className="singlestore">
                      <CustomLink
                        href={store?.url}
                        className={styles['storeBox']}
                      >
                        <figure>
                          <WsImage
                            src={store?.mid1_banner_image?.[0]?.image}
                            customerLoader={true}
                            width={900}
                            height={300}
                            alt={
                              store?.mid1_banner_image?.[0]?.alt ??
                              store?.mid1_banner_image?.[0]?.title ??
                              'banner_image'
                            }
                            quality={75}
                            // loading={'lazy'}
                            priority={false}
                            sizes="100vw"
                          />
                        </figure>
                        <p className={styles['customer_detail']}>
                          {store?.title}
                        </p>
                        {getDistance(store)}
                        <CustomLink
                          href={store?.url}
                          className={styles['view_product']}
                        >
                          View Store
                        </CustomLink>
                      </CustomLink>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default Cityslider;
