import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
import Ratings from "@/components/common/Ratings";
import { AppDispatch } from '@/store';
import { updateReview } from '@/store/features/reviewSlice';
import { encodeUrlSegments, timeAgo } from '@/utils/common';
import { useDispatch } from 'react-redux';

interface Props {
  review: any;
  handleModal: (inx: number) => void;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const Review: React.FC<Props> = ({ review, handleModal }) => {
  const images = review?.product_images;
  const dispatch = useDispatch<AppDispatch>();
  const [helpful, setHelp] = useState(false);
  const [count, setCount] = useState(review?.helpful || 0);
  const setHelpful = async () => {
    const post = { reviewId: review.review_id, counter: helpful ? -1 : 1 };
    const result: any = await dispatch(updateReview(post));
    if (result?.payload?.code === 200) {
      setHelp(!helpful);
    }
  };
  useEffect(() => {
    if (!review?.helpful || review?.helpful < 10) {
      const count = Math.floor(Math.random() * (30 - 15 + 1)) + 15;
      setCount(count);
    } else setCount(review?.helpful);
  }, []);
  return (
    <>
      <li>
        <div className={styles['right']}>
          <div className={styles['custmreview-str']}>
            <Ratings star={review.rating} />
          </div>
          <strong>{review.author}</strong>
          <p>{review.text}</p>
          <div className={styles['boximg']}>
            {images?.map((image: string, inx: number) => {
              return (
                <React.Fragment key={inx}>
                  {image && (
                    <div
                      className={styles['custm1']}
                      style={{ position: 'relative' }}
                      key={inx}
                      onClick={() => handleModal(inx)}
                    >
                      <Image
                        src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(image)}`}
                        alt="review"
                        quality={75}
                        // loading="lazy"
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          <div className={styles['nameFlex']}>
            <span>
              {review.author}
              <label>
                <i className={styles['checkmark']}></i>Verified Buyer
              </label>
              <small className={styles['date']}>
                {timeAgo(review.date_added)}
              </small>
            </span>
            <div
              onClick={setHelpful}
              className={`${styles['helpBtn']} ${helpful ? styles['active'] : ''}`}
            >
              <i className="fa"></i> Helpful |{' '}
              <span>{helpful ? (count || 0) + 1 : (count ?? 0)}</span>
            </div>
            {/* <input type="hidden" id="lastval68937" value="20"> */}
          </div>
        </div>
      </li>
    </>
  );
};

export default Review;
