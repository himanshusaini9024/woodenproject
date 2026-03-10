import Link from 'next/link';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import aboutStyle from './style.module.scss';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// import required modules
import WsStaticImage from '@/components/common/WsStaticImage';
import { Navigation } from 'swiper/modules';
const ExperienceStores = () => {
  const experienceStoreJson = {
    totalStores: '100',
    moreStores: true,
    title: 'Experience Stores Across India',
    subtitle: `Fuel Up Your Furniture Shopping like never before with our 100+ exclusive experience stores across India, where you can feel our premium range of quality products in-person.`,
    storeMapImgSrc: '/images/about/Map.jpg',
    storeMapImgAlt: 'Map of experience stores',
    mobileExploreUrl: '/offline-furniture-store',
    mobileExploreTitle: 'Visit Our Stores',
    storesList: [
      {
        url: '/furniture-store-bangalore',
        imgSrc: '/images/about/store-cities-1.png',
        alt: 'Bangalore stores',
        storeLocation: 'Bangalore',
        storesCount: '18 Stores',
      },
      {
        url: '/furniture-store-mumbai',
        imgSrc: '/images/about/store-cities-2.jpg',
        alt: 'Mumbai stores',
        storeLocation: 'Mumbai',
        storesCount: '10 Stores',
      },
      {
        url: '/furniture-store-chennai',
        imgSrc: '/images/about/store-cities-3.jpg',
        alt: 'Chennai stores',
        storeLocation: 'Chennai',
        storesCount: '7 Stores',
      },
      {
        url: '/furniture-store-hyderabad',
        imgSrc: '/images/about/store-cities-4.jpg',
        alt: 'Hyderabad stores',
        storeLocation: 'Hyderabad',
        storesCount: '10 Stores',
      },
      {
        url: '/furniture-store-pune',
        imgSrc: '/images/about/store-cities-5.jpg',
        alt: 'Pune stores',
        storeLocation: 'Pune',
        storesCount: '7 Stores',
      },
      {
        url: '/furniture-store-delhi',
        imgSrc: '/images/about/store-cities-6.jpg',
        alt: 'Delhi stores',
        storeLocation: 'Delhi',
        storesCount: '4 Stores',
      },
      {
        url: '/furniture-store-jaipur',
        imgSrc: '/images/about/store-cities-7.jpg',
        alt: 'Jaipur stores',
        storeLocation: 'Jaipur',
        storesCount: '6 Stores',
      },
      {
        url: '/offline-furniture-store',
        imgSrc: '/images/about/store-cities-8.jpg',
        alt: 'Stores in various cities',
        storeLocation: 'City',
        storesCount: '7 Stores',
      },
      {
        url: '/furniture-store-gurgaon',
        imgSrc: '/images/about/store-cities-9.jpg',
        alt: 'Gurgaon stores',
        storeLocation: 'Gurgaon',
        storesCount: '3 Stores',
      },
      {
        url: '/furniture-store-ahmedabad',
        imgSrc: '/images/about/store-cities-10.jpg',
        alt: 'Ahmedabad stores',
        storeLocation: 'Ahmedabad',
        storesCount: '2 Stores',
      },
    ],
  };
  const chunkArr = (arr: any, size: number) => {
    return arr.reduceRight(
      (r: any, i: number, _: any, s: any) => (r.push(s.splice(0, size)), r),
      []
    );
  };

  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section className={aboutStyle['section-experience-store']}>
          <div className="container-1200">
            <div className={aboutStyle['experience-store-title']}>
              <h2>
                <span>
                  {experienceStoreJson.totalStores}
                  {experienceStoreJson.moreStores ? <small>+</small> : ''}{' '}
                </span>{' '}
                {experienceStoreJson.title}
              </h2>
              <p>{experienceStoreJson.subtitle}</p>
            </div>
            <div className={aboutStyle['map-image']}>
              <WsStaticImage
                src={experienceStoreJson.storeMapImgSrc}
                alt={experienceStoreJson.storeMapImgAlt}
                width={724}
                height={586}
                // loading="lazy"
                quality={75}
              />
            </div>
          </div>
          <div
            className={`${aboutStyle['store-cities']} ${aboutStyle['store-cities-desktop']}`}
          >
            <div className="container-1200">
              <div className={aboutStyle['cities-details']}>
                {experienceStoreJson.storesList.map((store, i) => {
                  return (
                    <Link rel="preload" href={store.url} key={i}>
                      <div className={aboutStyle['cities-card']}>
                        <div className={aboutStyle['cities-store-img']}>
                          <WsStaticImage
                            src={store.imgSrc}
                            alt={store.alt}
                            //
                            width={250}
                            height={222}
                            // loading="lazy"
                            quality={75}
                            className='aspect-square w-full object-cover'
                          />
                        </div>
                        <div className={aboutStyle['cities-store-name']}>
                          <div
                            className={aboutStyle['cities-store-name-details']}
                          >
                            <span className={aboutStyle.storeLocation}>
                              {store.storeLocation}
                            </span>
                            <p>{store.storesCount}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          <div
            className={`${aboutStyle['store-cities']} ${aboutStyle['store-cities-mobile']}`}
          >
            <div className="container-1200 store-cities-mobile-slider">
              <Swiper
                slidesPerView={1}
                spaceBetween={12}
                navigation={true}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {chunkArr(experienceStoreJson.storesList, 4).map(
                  (n: any, index: number) => {
                    return (
                      // n.length == 4 &&
                      <SwiperSlide key={index}>
                        <div className={aboutStyle['cities-details']}>
                          {n.map((store: any, i: number) => {
                            return (
                              <Link rel="preload" href={store.url} key={i}>
                                <div className={aboutStyle['cities-card']}>
                                  <div
                                    className={aboutStyle['cities-store-img']}
                                  >
                                    <WsStaticImage
                                      src={store.imgSrc}
                                      alt={store.alt}
                                      width={250}
                                      height={222}
                                      // loading="lazy"
                                      quality={75}
                                    />
                                  </div>
                                  <div
                                    className={aboutStyle['cities-store-name']}
                                  >
                                    <div
                                      className={
                                        aboutStyle['cities-store-name-details']
                                      }
                                    >
                                      <span
                                        className={aboutStyle.storeLocation}
                                      >
                                        {store.storeLocation}
                                      </span>
                                      <p>{store.storesCount}</p>
                                    </div>
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </SwiperSlide>
                    );
                  }
                )}
              </Swiper>
              <div className={aboutStyle['cities-details-mobile-btn']}>
                <Link rel="preload" href={experienceStoreJson.mobileExploreUrl}>
                  <div className={aboutStyle['view-store']}>
                    {experienceStoreJson.mobileExploreTitle}
                    <WsStaticImage
                      src={'/images/about/ArrowRight.svg'}
                      alt="Arrow right"
                      width={16}
                      height={16}
                      // loading="lazy"
                      quality={75}
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ExperienceStores;
