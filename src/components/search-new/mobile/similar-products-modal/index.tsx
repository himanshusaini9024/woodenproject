import styles from './style.module.scss';

import dynamic from 'next/dynamic';
import React, { useEffect, useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { Navigation } from 'swiper/modules';

import ProductCardSkeleton from '@/components/common/skeletons/mobile/product-card';
import { apiService } from '@/services/ApiService';

const ProductCard = dynamic(() => import('./product-simple-card'));

interface SimilarProductsProps {
  product: any;
}

const MobileSimilarProductsModal: React.FC<SimilarProductsProps> = ({
  product,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);
  const apiCalledRef = useRef(false);

  const fetchSimilarProducts = async () => {
    const result = await apiService.post<any>('product/getSimilarProducts', {
      productIds: product.smilar_product_id,
    });

    setProducts(result.data);

    setLoading(false);
  };

  useEffect(() => {
    if (product && product.smilar_product_id && !apiCalledRef.current) {
      apiCalledRef.current = true;
      fetchSimilarProducts();
    }
  }, [product]);

  return (
    <div className={styles.sellercontent}>
      <>
        {loading ? (
          <div style={{ display: 'flex', gap: '20px' }}>
            {Array(2)
              .fill(null)
              .map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
          </div>
        ) : (
          <>
            {products && (
              <div className="sellerslider similar-modal-slider">
                <Swiper
                  slidesPerView={1.7}
                  spaceBetween={10}
                  navigation={true}
                  breakpoints={{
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
                  {products.map((sproduct, index) => (
                    <SwiperSlide key={index}>
                      <ProductCard product={sproduct} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}
          </>
        )}
      </>
    </div>
  );
};

export default MobileSimilarProductsModal;
