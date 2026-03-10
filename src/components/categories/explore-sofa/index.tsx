import React from 'react';
import styles from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsImage from '@/components/common/WsImage';
import CustomLink from '@/components/CustomLink';

interface ExploreSofaColorProps {
  data: any;
}

const ExploreSofaColor: React.FC<ExploreSofaColorProps> = ({ data }) => {
  return (
    <>
      <section className={styles.exploresofasection}>
        <div className={styles.exploresofainner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.exploresofaheading}>
                <h2>{data?.title ?? ''}</h2>
                <p>{data?.subtitle ?? ''}</p>
              </div>
            </div>
          </div>
          <div className={styles.exploresofacontent}>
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
                {data?.items?.map((explsofa: any, index: number) => (
                  <SwiperSlide key={index}>
                    <CustomLink
                      href={explsofa.url}
                      className={styles.exploresofacard}
                    >
                      <div className={styles.exploresofaimg}>
                        <WsImage
                          src={explsofa.imgSrc}
                          // src={`${imageBaseUrl?.replaceAll('cache/', '')}${explsofa.imgSrc}`}
                          className="lazy loaded"
                          alt={explsofa.altText}
                          width={500}
                          height={500}
                          data-was-processed="true"
                        />
                      </div>
                      <div className={styles.exploresofatext}>
                        <h4>{explsofa.name}</h4>
                        <p>{explsofa.startingPrice}</p>
                      </div>
                    </CustomLink>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExploreSofaColor;
