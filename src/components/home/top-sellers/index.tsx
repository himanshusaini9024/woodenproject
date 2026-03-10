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
import { useSelector } from 'react-redux';
import { getRequestedSettings } from '@/store/features/commonSlice';
import { getSettingByKeyValue, updateImageVersion } from '@/utils/common';

interface TopSellersProps {
  data: any;
}

const TopSellers: React.FC<TopSellersProps> = ({ data }) => {
  const requestedSettings = useSelector(getRequestedSettings);
  const imgVer = getSettingByKeyValue(requestedSettings, 'config_imgvrsn');
  data.items = updateImageVersion(data?.items, 'v', imgVer);
  return (
    <>
      <section className={styles.sellersection}>
        <div className="home-container-1600">
          <div className={styles.sellerinner}>
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.sellerheading}>
                  <div className={styles.headingNew}>{data?.title}</div>
                  <p className={styles.subtitle}>
                    These bestsellers are a hit—grab yours while they last!
                  </p>
                </div>
              </div>
            </div>
            <div className={styles.sellercontent}>
              <div className="sellerslider best-seller-slider swiper-disabled-none">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={12}
                  navigation={true}
                  breakpoints={{
                    767: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                    },
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                    1300: {
                      slidesPerView: 4,
                      spaceBetween: 12,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {data?.items?.map((seller: any, index: number) => (
                    <SwiperSlide key={index}>
                      <Link
                        href={`${process.env.NEXT_PUBLIC_BASE_URL}/${seller.href}`}
                        className={styles.sellercard}
                      >
                        <div className={styles.sellerimg}>
                          <figure>
                            <Image
                              src={seller.imgSrc}
                              alt={seller.alt}
                              title={seller.title}
                              width={500}
                              height={500}
                            />
                          </figure>
                          <span className={styles.bestbtnimg}>
                            {seller.saleStatus}
                          </span>
                        </div>
                        <div className={styles.sellertext}>
                          <p className={styles.productname}>
                            {seller.productName}
                          </p>
                          <p className={styles.price}>
                            {seller.price.replaceAll('Rs ', '₹')}{' '}
                            <del className={styles.offprice}>
                              {seller.originalPrice.replaceAll('Rs ', '₹')}
                            </del>
                            <span className={styles.discountoff}>
                              {seller.discount}
                            </span>
                          </p>
                          {/* <h5 className={styles.sale}>
                            {' '}
                            <WsStaticImage
                              className="lazy loaded"
                              src="/images/category-new/ship.svg"
                              alt="Ships"
                              width={22}
                              height={22}
                            />
                            Ships in 2 days
                          </h5> */}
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

export default TopSellers;
