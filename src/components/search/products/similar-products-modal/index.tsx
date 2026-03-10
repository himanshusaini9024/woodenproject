import styles from './style.module.scss';

import React, { useEffect, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { Navigation } from 'swiper/modules';

import { apiService } from '@/services/ApiService';
import dynamic from 'next/dynamic';
const ProductCard = dynamic(() => import('../product-simple-card'));
const WsInnerLoader = dynamic(
  () => import('@/components/common/WsLoader/WsInnerLoader')
);
const FullPageLoader = dynamic(
  () => import('@/components/common/WsLoader/FullPageLoader')
);

interface SimilarProductsProps {
  product: any;
  onClose: () => void;
}

const SimilarProductsModal: React.FC<SimilarProductsProps> = ({
  product,
  onClose,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState<string | null>(null);

  const fetchSimilarProducts = async () => {
    try {
      const result = await apiService.post<any>('product/getSimilarProducts', {
        productIds: product.product_detail.smilar_product_id,
      });

      setProducts(result.data);
    } catch (err) {
      // setError('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (product && product.product_detail.smilar_product_id) {
      fetchSimilarProducts();
    } else {
      setLoading(false); // Stop loading if there's no valid product ID
      // setError('Invalid product ID');
    }
  }, [product]);

  return (
    <div className={styles.sellercontent}>
      <>
        {loading ? (
          <FullPageLoader />
        ) : (
          <>
            {products ? (
              <div className="sellerslider similar-modal-slider">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={12}
                  navigation={true}
                  loop={true}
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
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {products.map((sproduct, index) => (
                    <SwiperSlide key={index}>
                      <ProductCard product={sproduct} onClose={onClose} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            ) : (
              <WsInnerLoader />
            )}
          </>
        )}
      </>
    </div>
  );
};

export default SimilarProductsModal;
