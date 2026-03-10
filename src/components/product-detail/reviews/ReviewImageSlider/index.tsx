import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import { encodeUrlSegments } from '@/utils/common';
const Rating = dynamic(
  () => import('react-simple-star-rating').then((mod) => mod.Rating),
  {
    ssr: false,
  }
);
// import { apiService } from '@/services/ApiService';
const FullPageLoader = dynamic(
  () => import('@/components/common/WsLoader/FullPageLoader')
);
import { Swiper as SwiperType } from 'swiper/types';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { updateReview } from '@/store/features/reviewSlice';
import WsImage from '@/components/common/WsImage';
import LazyLoadComponent from '@/components/lazyLoad/lazyLoad';

interface ReviewImageSliderProps {
  slug: string | null;
  index: number;
  id: number;
  reviews: any[];
  isMobile: boolean;
  onSwiper: (swiper: SwiperType) => void;
}

const ReviewImageSlider: React.FC<ReviewImageSliderProps> = ({
  index,
  id,
  reviews,
  isMobile,
  onSwiper,
}) => {
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [review, setReview] = useState<any>({});
  // const [idx, setIndex] = useState(0);
  const swiperRef = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const [helpful, setHelp] = useState(false);
  const [count, setCount] = useState(review?.helpful || 0);
  useEffect(() => {
    if (!review?.helpful || review?.helpful < 10) {
      const count = Math.floor(Math.random() * (30 - 15 + 1)) + 15;
      setCount(count);
    } else setCount(review?.helpful);
  }, []);
  useEffect(() => {
    setLoading(true);
    if (reviews?.length > 0) {
      const idx = reviews?.findIndex((x: any) => x.review_id === id);
      setReview(reviews[idx]);
      setTimeout(() => {
        setShow(true);
      }, 0);
    }
    setLoading(false);
  }, [id, index]);
  // useEffect(() => {
  //   fetchReviews();
  // }, []);
  // const fetchReviews = async () => {
  //   setLoading(true);
  //   const result = await apiService.get<any>(`allProductReview/${slug}`);
  //   if (!result) {
  //     setLoading(false);
  //     return;
  //   }
  //   setReviews(result.data);
  //   setTimeout(() => {
  //     setShow(true);
  //   }, 0);
  //   setLoading(false);
  // };
  const handleChange = (e: any) => {
    setLoading(true);
    const id = e.slides[e.activeIndex]?.id;
    const ind = reviews?.findIndex((x: any) => x.review_id === parseInt(id));
    setReview(reviews[ind]);
    // setIndex(ind >= 0 ? ind : e.activeIndex ?? 0);
    setLoading(false);
  };

  const setHelpful = async () => {
    const post = { reviewId: id, counter: helpful ? -1 : 1 };
    const result: any = await dispatch(updateReview(post));
    if (result?.payload?.code === 200) {
      setHelp(!helpful);
    }
  };
  return (
    <div className={styles.reviewImageSlider}>
      <div
        className={`${['review-slider-modal']}`}
        style={{ display: show && !isMobile ? 'flex' : 'block' }}
      >
        {loading ? (
          <FullPageLoader />
        ) : (
          <>
            <div className={styles['swiperDiv']}>
              <Swiper
                initialSlide={index}
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                onSwiper={onSwiper}
                loop={false}
                onSlideChange={handleChange}
                ref={swiperRef}
                navigation
              >
                {reviews?.map(
                  (review: any) =>
                    review?.product_images?.length > 0 &&
                    review?.product_images?.map(
                      (image: any, index: number) =>
                        image?.trim() !== '' && (
                          <SwiperSlide
                            key={`${review.review_id}-${index}`}
                            id={review.review_id}
                          >
                            <div className={styles.reviewSlide}>
                              <div className={styles.imageContainer}>
                                <LazyLoadComponent>
                                  <WsImage
                                    src={encodeUrlSegments(image)}
                                    // src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(image)}`}
                                    alt="review"
                                    quality={75}
                                    lazy={true}
                                    fill
                                    loading="lazy"
                                    style={{ objectFit: 'cover' }}
                                  />
                                </LazyLoadComponent>
                              </div>
                            </div>
                          </SwiperSlide>
                        )
                    )
                )}
              </Swiper>
            </div>
            <div className={styles['review-content']}>
              <h3>{review?.author}</h3>
              <div className={styles.rating}>
                {review?.rating > 0 && (
                  <Rating
                    initialValue={review?.rating}
                    allowFraction={true}
                    readonly
                    size={16}
                    fillColor={'#E27A34'}
                    SVGstorkeWidth={1}
                    SVGstrokeColor={'#E27A34'}
                    emptyColor={'#FFFFFF'}
                  />
                )}
              </div>
              <p>{review?.text}</p>
              <div
                onClick={setHelpful}
                className={`${styles['helpBtn']} ${helpful ? styles['active'] : ''}`}
              >
                <i className="fa"></i> Helpful |{' '}
                <span>
                  {/* {helpful ? review?.helpful + 1 ?? 1 : review?.helpful ?? 0} */}
                  {helpful ? (count ?? 0) + 1 : (count ?? 0)}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReviewImageSlider;
