
import React from 'react';
import styles from '@/components/product-detail/recentlyViewed/style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import Product from '@/components/category/category-products/product';
import { Navigation } from 'swiper/modules';

export default function ProductCardSlider({ products }: any) {
  if (products == null || products?.length == 0) return null;
  return (
    <section className={`${styles.itemsection} bg-white py-10 md:py-16`}>
      <div className="container-fluid">
        <div className={styles.iteminner}>
          <div className="wdRow">
            <div className="wdCol-lg-12">
              <div className='mb-5 md:mb-10'>
                <p className='font-pangrammedium text-secondarytext text-center text-font20 md:text-font24 tracking-wide'>Top Selling Hotel Furniture Products</p>
                <span className='w-20 border border-primaryBg block mt-3 mx-auto'></span>
              </div>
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
                    slidesPerView: 4,
                    spaceBetween: 8,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {products?.map((item: any, index: any) => (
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
  )
}

