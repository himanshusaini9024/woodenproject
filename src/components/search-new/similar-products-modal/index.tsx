import styles from './style.module.scss';

import React, { useEffect, useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { Navigation } from 'swiper/modules';

import { apiService } from '@/services/ApiService';
import WsStaticImage from '@/components/common/WsStaticImage';
import ProductCard from '../product-simple-card';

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
  const [fadeOut, setFadeOut] = useState(false);
  // const [error, setError] = useState<string | null>(null);
  const apiCalledRef = useRef(false);
  const SimilarProductsArray: string[] = product.smilar_product_id.split(',');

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

  useEffect(() => {
    if (!loading) {
      setFadeOut(true); // Start fade-out animation
      setTimeout(() => setLoading(false), 500); // Hide after animation
    }
  }, [loading]);

  return (
    <div className={styles.sellercontent}>
      {loading ? (
        <div
          style={{
            display: 'flex',
            minHeight: '330px',
            // minHeight: '700px',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: fadeOut ? 0 : 1,
            transition: 'opacity 0.5s ease-in-out',
          }}
        >
          <WsStaticImage
            width={160}
            height={30}
            alt="Loading..."
            src={'/images/30.gif'}
            quality={75}
            loading="eager"
            priority
          />
        </div>
      ) : (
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
                slidesPerView: SimilarProductsArray.length < 3 ? 2 : 3,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: SimilarProductsArray.length < 3 ? 2 : 3,
                spaceBetween: 10,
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
      )}
    </div>
  );
};

export default SimilarProductsModal;
