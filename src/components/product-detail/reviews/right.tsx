import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
import dynamic from 'next/dynamic';
const Review = dynamic(() => import('./review'));
import WsImage from '@/components/common/WsImage';
import { encodeUrlSegments } from '@/utils/common';
import { Swiper as SwiperType } from 'swiper/types';
import { useMediaQuery } from '@react-hook/media-query';
import { apiService } from '@/services/ApiService';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const ReviewImageSlider = dynamic(() => import('./ReviewImageSlider'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
interface Props {
  product: any;
}

const RightReview: React.FC<Props> = ({ product }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState<any>([]);
  const [reviewList, setReviewList] = useState([]);
  const [images, setImages] = useState([]);

  const fetchReviews = async (page: number = 1, limit: number = 5) => {
    setLoading(true);

    const url = `allProductReview/${product.url}?page=${page}&limit=${limit}`;

    try {
      const result = await apiService.get<any>(url);

      if (result?.code === 200) {
        setReviews(result.data.reviews);
        setReviewList(result.data.reviews.slice(0, limit));
      } else {
        setLoading(false);
        return;
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setLoading(false);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchReviews(1, 5);
  }, [product]);

  useEffect(() => {
    const newImages = reviews.reduce((acc: any, review: any) => {
      const reviewImages = review?.product_images;
      if (reviewImages?.length > 0 && reviewImages[0] !== '') {
        acc.push({ id: review.review_id, image: reviewImages[0] });
      }
      return acc;
    }, []);
    setImages(newImages);
  }, [reviews]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [id, setId] = useState(0);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleModal = (j: number, inx: any) => {
    let row = 0;
    for (let i = 0; i < reviews?.length; i++) {
      if (reviews[i]?.review_id !== inx) {
        const images = reviews[i]?.product_images?.filter(
          (img: any) => img != ''
        );
        row += images?.length ?? 0;
      } else {
        row += j;
        break;
      }
    }
    handleOpenModal(row, inx);
  };
  const handleImgModal = (inx: number = 0, id: number) => {
    let row = inx;
    if (inx === 0) handleOpenModal(0, id);
    else {
      let cnt = 0;
      for (let i = 0; i < product?.reviews; i++) {
        if (i === 0) row = 0;
        const images = product.reviews[i]?.product_images?.filter(
          (img: any) => img != ''
        );
        if (images) {
          row += images?.length ?? 1;
          if (cnt == i) break;
          cnt++;
        }
      }
      handleOpenModal(row, id);
    }
  };
  const handleOpenModal = (inx: number = 0, id: number) => {
    setIsModalOpen(true);
    setIndex(inx);
    setId(id);
    slideTo(inx);
  };

  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const handleSwiper = (swiper: SwiperType) => {
    setSwiperInstance(swiper);
  };

  const slideTo = (index: any) => {
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  return (
    <>
      {loading ? (
        <div className={styles['loading']}>Loading...</div>
      ) : (
        <>
          {images?.length > 0 && (
            <div className={styles['reviewimages']}>
              <span>Reviews with images</span>
              <ul className={`${styles['reviewImg']} ${styles['reviewSlide']}`}>
                {images?.slice(0, 4).map((a: any, index: number) => (
                  <li
                    className={`${styles['custimage']} ${styles['onscrollimg']}`}
                    key={index}
                    style={{ position: 'relative' }}
                    onClick={() => handleImgModal(index, a.id)}
                  >
                    <WsImage
                      customerLoader={false}
                      src={encodeUrlSegments(a.image)}
                      // src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(a.image)}`}
                      alt="review"
                      quality={75}
                      // loading="lazy"
                      fill
                      style={{ objectFit: 'cover' }}
                      key={a.id}
                    />

                    {product.total_review > 4 && index === 3 && (
                      <label>+{product.total_review}</label>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className={styles['custmReview']}>
            {reviewList.map((review: any, index: number) => (
              <Review
                review={review}
                key={index}
                handleModal={(i) => handleModal(i, review.review_id)}
              />
            ))}
          </ul>

          {!isMobile ? (
            <WsModal
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              size="large"
              mainClass="review-image-modal"
            >
              <ReviewImageSlider
                id={id}
                index={index}
                slug={product.url}
                reviews={reviews}
                onSwiper={handleSwiper}
                isMobile={isMobile}
              />
            </WsModal>
          ) : (
            <WsSidebar isOpen={isModalOpen} onClose={handleCloseModal} title="">
              <ReviewImageSlider
                id={id}
                index={index}
                slug={product.url}
                reviews={reviews}
                onSwiper={handleSwiper}
                isMobile={isMobile}
              />
            </WsSidebar>
          )}
        </>
      )}
    </>
  );
};

export default RightReview;
