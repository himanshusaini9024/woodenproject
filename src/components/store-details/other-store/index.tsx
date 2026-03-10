import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { getStoresPincode } from '@/store/features/storeLocationSlice';
import { getCookie } from 'cookies-next';
import { useSelector } from 'react-redux';
import { Navigation } from 'swiper/modules';

interface OtherStoreProps {
  // data: React.ReactNode[];
  stores?: any;
  city?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const OtherStore: React.FC<OtherStoreProps> = () => {
  const [city, setCity] = useState('');
  const [stores, setStores] = useState<string[]>([]);
  const store = useSelector(getStoresPincode);
  useEffect(() => {
    const pin = getCookie('pincode');
    if (pin) setLocations();
  }, [store]);

  const setLocations = () => {
    const city = getCookie('city');
    const pin = getCookie('pincode');
    if (pin && city && localStorage.location) {
      const location = JSON.parse(localStorage.location);
      if (location?.length > 0) {
        setCity(location[0].city);
        setStores(location);
      }
    }
  };
  const swiperRef: any = useRef(null);
  const getImageUrl = (imageUrl: any) => {
    const imagePath = `${imageBaseUrl?.replace('cache/', '')}${imageUrl?.replaceAll(' ', '%20')}`;
    return !imageUrl?.toLowerCase().includes('opening')
      ? imagePath
      : '/images/store/fur-store-17.jpg';
    // `${imageBaseUrl}${addCoordinatesToImagePath(imageUrl.replaceAll(' ', '%20'), 810, 702)}`
  };

  if (stores.length == 0) {
    return null;
  }
  return (
    <>
      <section className='py-5 md:py-10 mb-3'>
        <div className="container-fluid">
          <p className='font-pangrammedium text-xl md:text-2xl text-secondarytext text-center mb-4 tracking-wide'>Other Stores - {city}</p>
          <div
            className={`slider-arrow-outside other-store-slider ${stores.length < 4 && 'other-store-slider-onestore'}`}
          >
            <Swiper
              slidesPerView={1.5}
              spaceBetween={10}
              navigation={true}
              breakpoints={{
                768: {
                  slidesPerView: 4,
                  spaceBetween: 10,
                },
              }}
              modules={[Navigation]}
              className="mySwiper"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
            >
              {stores
                ?.sort(
                  (a: any, b: any) => a.information_id - b.information_id
                )
                ?.map((store: any, index: number) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/${store?.url}`}
                      className='inline-block cursor-pointer group'
                    >

                      <Image
                        src={getImageUrl(
                          store?.mid1_banner_image?.[0]?.image
                        )}
                        alt={
                          store?.mid1_banner_image?.[0].alt ||
                          store?.mid1_banner_image?.[0].title
                        }
                        title={store.title}
                        width={365}
                        height={128}
                        loading='lazy'
                        className='w-full md:h-64 h-44 object-cover mb-2 rounded-sm group-hover:grayscale transition-all'

                      />


                      <p className="text-sm md:text-font15 font-pangramregular tracking-wide text-secondarytext mb-1">{store?.title}</p>
                      <p
                        className='text-primaryBg font-pangramregular tracking-wide group-hover:underline'>
                        View Details
                      </p>

                    </Link>
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>
          <div className=''>
            <Link
              href={'/offline-furniture-store'}
              className='text-sm text-secondarytext font-pangrammedium tracking-wide px-3 py-2 border border-secondary300 rounded-full hover:bg-lightgrayColor block mt-6 md:mt-10 mx-auto text-center max-w-44 transition-all'
            >
              Store In Other City
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default OtherStore;
