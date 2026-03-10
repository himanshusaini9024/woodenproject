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

interface ModularFurnitureProps {
  data: any;
}
const ModularFurniture: React.FC<ModularFurnitureProps> = ({ data }) => {
  return (
    <section className={styles.modfurnituresectiopn}>
      <div className="home-container-1600">
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.modfurnitureheading}>
              <div className={styles.headingNew}>{data?.title}</div>
              <p>{data?.subtitle}</p>
            </div>
          </div>
        </div>
        <div className="collectionsslider swiper-disabled-none">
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
              1300: {
                slidesPerView: 4,
                spaceBetween: 12,
              },
            }}
            modules={[Navigation]}
            className="mySwiper"
          >
            {data?.items?.map((category: any, index: number) => (
              <SwiperSlide key={index}>
                <Link href={category.link} className={styles.modfurniturecard}>
                  <figure>
                    <Image
                      width={445}
                      height={386}
                      quality={75}
                      // loading="lazy"
                      src={category.imageUrl}
                      alt={category.alt}
                      title={category.name}
                    />
                  </figure>

                  <p className={styles.modfurnituretext}>
                    <span className={styles.modfurniturename}>
                      {category.name}
                    </span>
                    <span>{category.price.replace('Rs ', '₹')}</span>
                  </p>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className={styles.modfurniturbottom}>
          <Link
            href="/modular-furniture"
            className={`${styles['btn-primary']} btn btn-primary`}
          >
            View All
            <WsStaticImage
              src={'/images/categories/view-all-link-arrow.svg'}
              alt="media"
              width={17}
              height={17}
              quality={75}
              // loading="lazy"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ModularFurniture;
