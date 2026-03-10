
import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import Product from '@/components/category/category-products/product';
import { useRecentProducts } from '@/utils/trackRecentProduct';
import { Navigation } from 'swiper/modules';

interface RecentlyViewProps {
  // data: React.ReactNode[];
}
const RecentlyView: React.FC<RecentlyViewProps> = () => {
  const recentData = useRecentProducts();
  if (recentData.length == 0) return null;
  return (
    <>
      <section className={`${styles.itemsection} bg-white py-7 md:mb-7 border-y-slate-200 border-y`}>
        <div className="container-fluid">
          <div className={styles.iteminner}>
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <p className={styles.itemheading}>
                  Recently Viewed Products
                </p>
              </div>
            </div>
            <div className={styles.itemcontent}>
              <div className="similar-modal-slider itemslider">
                <Swiper
                  slidesPerView={1.5}
                  spaceBetween={5}
                  navigation={true}
                  loop={false}
                  breakpoints={{
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 8,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {recentData?.map((item, index) => (
                    <SwiperSlide key={index}>
                      <Product product={item} />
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

export default RecentlyView;
