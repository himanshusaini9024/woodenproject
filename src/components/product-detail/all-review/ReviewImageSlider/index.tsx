import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './style.module.scss';
import Image from 'next/image';
import { encodeUrlSegments } from '@/utils/common';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import { Swiper as SwiperType } from 'swiper/types';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { updateReview } from '@/store/features/reviewSlice';

interface ReviewImageSliderProps {
  id: number;
  index: number;
  reviews: any;
  isMobile: boolean;
  onSwiper: (swiper: SwiperType) => void;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const ReviewImageSlider: React.FC<ReviewImageSliderProps> = ({
  index,
  id,
  reviews,
  isMobile,
  onSwiper,
}) => {
  const swiperRef = useRef(null);
  const [idx, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [helpful, setHelp] = useState(false);
  useEffect(() => {
    const idx = reviews.findIndex((x: any) => x.review_id === id);
    setIndex(idx);
    if (!reviews[idx]?.helpful || reviews[idx]?.helpful < 10) {
      const count = Math.floor(Math.random() * (30 - 15 + 1)) + 15;
      setCount(count);
    } else setCount(reviews[idx]?.helpful);
    setTimeout(() => {
      setShow(true);
    }, 0);
  }, [index]);
  const handleChange = (e: any) => {
    const id = e.slides[e.activeIndex]?.id;
    const ind =
      id && reviews?.findIndex((x: any) => x.review_id === parseInt(id));
    ind && setIndex(ind >= 0 ? ind : (e.activeIndex ?? 0));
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
        className="review-slider-modal"
        style={{ display: show && !isMobile ? 'flex' : 'block' }}
      >
        <div className={styles['swiperDiv']}>
          <Swiper
            initialSlide={index}
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            onSwiper={onSwiper}
            onSlideChange={handleChange}
            ref={swiperRef}
            loop={true}
            navigation
          >
            {reviews?.map(
              (review: any) =>
                review?.product_images?.length > 0 &&
                review?.product_images?.map(
                  (image: any, index: number) =>
                    image?.trim() !== '' && (
                      <SwiperSlide
                        key={`${review?.review_id}-${index}`}
                        id={review?.review_id}
                      >
                        <div className={styles.reviewSlide}>
                          <div className={styles.imageContainer}>
                            <Image
                              src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(image)}`}
                              alt="review"
                              quality={75}
                              // loading="lazy"
                              fill
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                        </div>
                      </SwiperSlide>
                    )
                )
            )}
          </Swiper>
        </div>
        <div className={styles['review-content']}>
          <h3>{reviews[idx]?.author}</h3>
          <div className={styles.rating}>
            {reviews[idx]?.rating > 0 && (
              <Rating
                initialValue={reviews[idx]?.rating}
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
          <p>{reviews[idx]?.text}</p>
          <div
            className={`${styles['helpBtn']} ${helpful ? styles['active'] : ''}`}
            onClick={setHelpful}
          >
            <i className="fa"></i> Helpful |{' '}
            {/* <span>{helpful ? reviews[idx]?.helpful + 1 ?? 1 : reviews[idx]?.helpful ?? 0}</span> */}
            <span>{helpful ? count + 1 : (count ?? 0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewImageSlider;
