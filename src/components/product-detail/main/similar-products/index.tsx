import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import styles from './style.module.scss';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { decodeHTMLEntities } from '@/utils/common';
// import dynamic from 'next/dynamic';
import Product from '@/components/category/category-products/product';
import { Navigation } from 'swiper/modules';
// const Product = dynamic(() => import('./product'));

interface SimilarProductsProps {
  products: any;
  primaryCat: any;
}

const SimilarProducts: React.FC<SimilarProductsProps> = ({
  products,
  primaryCat,
}) => {
  const primaryCategory = primaryCat;

  return (
    <section className={styles['similar-section']}>
      <div className="container-fluid px-sm-0">
        <h2 className={styles['heading-product']}>
          {primaryCategory
            ? `Visually Similar ${decodeHTMLEntities(primaryCategory)}`
            : `Explore The Sets, Elevate Your Experience With This Product!`}
        </h2>
        <div className={styles['similar-content']}>
          {products && (
            <div className="similar-modal-slider similar-vis-slider disabled-slider-arrow">
              <Swiper
                slidesPerView={1.5}
                spaceBetween={10}
                navigation={true}
                breakpoints={{
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {products.map((product: any, index: number) => (
                  <SwiperSlide key={index}>
                    <Product product={product} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SimilarProducts;
