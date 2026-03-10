import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import WsFillImage from '@/components/common/WsFillImage';
import CustomLink from '@/components/CustomLink';
import { Autoplay, Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';

interface BannerProps {
  items: any;
}
const Banner: React.FC<BannerProps> = ({ items }) => {
  return (
    <>
      <section className={styles['banner-section']}>
        <div className="container-1600 p-0">
          <div className={styles['banner-content']}>
            <div className={styles['banner-left']}>
              <div className={styles['banner-slider']}>
                <div className="bannerswiperslider">
                  <Swiper
                    navigation={true}
                    loop={true}
                    modules={[Navigation, Autoplay]}
                    className="mySwiper"
                    autoplay={{
                      delay: 2000,
                      disableOnInteraction: false,
                    }}
                  >
                    {items?.items?.map((banner: any, index: number) => (
                      <SwiperSlide key={index}>
                        <CustomLink href={banner.href}
                          webengageEvent="Banner Clicked"
                          webengageProps={{
                            bannerIndex: index,
                            "Banner Name": banner.title,
                            'Banner Category': 'Home Banner',
                            Source: 'Home'
                          }}>
                          <figure>
                            <WsStaticImage
                              alt={banner.alt}
                              src={banner.image}
                              title={banner.title}
                              width={1000}
                              height={600}
                              // loading={index == 0 ? 'eager' : 'lazy'}
                              priority={index == 0 ? true : false}
                            />
                          </figure>
                        </CustomLink>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
            <div className={styles['banner-right']}>
              <div className="wdRow wdgy-2">
                {items.itemsRight.map((item: any, index: number) => (
                  <div
                    key={index}
                    className={`wdCol-lg-12 wdCol-md-12 ${index % 2 === 0 ? 'wdCol-sm-6' : ''}`}
                  >
                    <div className={styles['banner-img']}>
                      <CustomLink href={item.href} webengageEvent="Banner Clicked"
                        webengageProps={{
                          bannerIndex: index,
                          "Banner Name": item.title,
                          'Banner Category': 'Home Banner',
                          Source: 'Home Page'
                        }}>
                        <figure>
                          <WsFillImage
                            src={item.image}
                            alt={item.alt}
                            title={item.title}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                            priority
                          />
                        </figure>
                      </CustomLink>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <section className={styles.discountsection}>
        <div className={styles.discountinner}>
          <div className="container-1600 p-0">
            <div className={styles.discountimg}>
              <figure>
                <WsFillImage
                  src={`/images/home-new1/emi-banner.jpg?v=${imgVer}`}
                  alt="Emi Installation"
                  // width={'1600'}
                  // height={'142'}
                  quality={100}
                  sizes="100vw"
                />
              </figure>
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
};

export default Banner;
