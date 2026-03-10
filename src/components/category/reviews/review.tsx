import { capitalizeWords, convertDate } from '@/utils/common';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
type ReviewProps = {
  title?: string;
  review?: any;
};

const words = [
  'Amazing',
  'Super',
  'Highly recommended',
  'Awesome',
  'Fantastic',
  'Excellent',
];
const Review: React.FC<ReviewProps> = ({ title = 'Review', review }) => {
  const getRandomReviewWord = () => {
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
  };

  return (
    <div className={styles['review-card']}>
      <div className={styles['prodct-text']}>
        <ul className={styles['detail-product']}>
          <li>
            <p className={styles['product-name']}>{title}</p>
          </li>
          <li>
            <div className={styles['rating-div']}>
              <span
                className={
                  styles[review?.rating >= 4 ? 'rating-green' : 'rating-m']
                }
              >
                {review?.rating}
                <WsStaticImage
                  src={'/images/category/star-white.svg'}
                  alt="star"
                  width={16}
                  height={16}
                  // loading="lazy"
                  quality={75}
                />
              </span>
              <span className={styles['rating-text']}>
                {review?.rating >= 4 ? getRandomReviewWord() : 'Nice'}
              </span>
            </div>
          </li>
          <li>
            <p className={styles['para-text']}>{review?.text}</p>
          </li>
          <li className={styles['nameflex']}>
            <span>{capitalizeWords(review?.author)}</span>
            <span>
              <WsStaticImage
                src={'/images/category/icn-grey-check.svg'}
                alt="star"
                width={14}
                height={14}
                // loading="lazy"
                quality={75}
              />
              Certified Buyer
            </span>
            <span>{convertDate(review?.date_added, 'MMM-YYYY')}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Review;
