import React from 'react';
import styles from './style.module.scss';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import { useMediaQuery } from '@react-hook/media-query';
import { useDispatch } from 'react-redux';
import { showLoginModal } from '@/store/features/loginSlice';
import dynamic from 'next/dynamic';

const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsBar = dynamic(() => import('@/components/common/WsBar'));
interface Props {
  product: any;
  isModalOpen: boolean;
  setIsModalOpen: (val: boolean) => void;
}

const LeftReview: React.FC<Props> = ({
  product,
  isModalOpen,
  setIsModalOpen,
}) => {
  const dispatch = useDispatch();
  const handleModal = () => {
    if (localStorage.customerDetails || isModalOpen)
      setIsModalOpen(!isModalOpen);
    else dispatch(showLoginModal());
  };
  const isMobile = useMediaQuery('(max-width: 767px)');
  return (
    <>
      <div className={styles['ratingsBox']}>
        <div className={styles['ratings']}>
          <Rating
            initialValue={isMobile ? 1 : Math.round(product.star)}
            allowFraction={true}
            readonly
            size={23}
            fillColor={'#f9763a'}
            SVGstorkeWidth={1}
            SVGstrokeColor={'#f9763a'}
            iconsCount={isMobile ? 1 : Math.round(product.star)}
            emptyColor={'#FFFFFF'}
          />
          <span className={styles['rating-no']}> {product.star}</span>
        </div>
        {/* <p>
          {product.rating && <>{product.rating} Ratings &amp; </>}
          {product.total_review && <>{product.total_review} Reviews</>}
        </p> */}
      </div>
      <div className={styles['ratingbar']}>
        <p className={styles['side']}>
          5 <i className="fa fa-star"></i>
        </p>
        <div className={styles['middle']}>
          <div className={styles['bar-container']}>
            <WsBar type={5} widthPercentage={product.star5} />
          </div>
        </div>
        <p className={`${styles['side']} ${styles['right']}`}>
          {' '}
          {product.star5}%
        </p>

        <p className={styles['side']}>
          4 <i className="fa fa-star"></i>
        </p>
        <div className={styles['middle']}>
          <div className={styles['bar-container']}>
            <WsBar type={4} widthPercentage={product.star4} />
          </div>
        </div>
        <p className={`${styles['side']} ${styles['right']}`}>
          {' '}
          {product.star4}%
        </p>

        <p className={styles['side']}>
          3 <i className="fa fa-star"></i>
        </p>
        <div className={styles['middle']}>
          <div className={styles['bar-container']}>
            <WsBar type={3} widthPercentage={product.star3} />
          </div>
        </div>
        <p className={`${styles['side']} ${styles['right']}`}>
          {' '}
          {product.star3}%
        </p>

        <p className={styles['side']}>
          2 <i className="fa fa-star"></i>
        </p>
        <div className={styles['middle']}>
          <div className={styles['bar-container']}>
            <WsBar type={2} widthPercentage={product.star2} />
          </div>
        </div>
        <p className={`${styles['side']} ${styles['right']}`}>
          {' '}
          {product.star2}%
        </p>

        <p className={styles['side']}>
          1 <i className="fa fa-star"></i>
        </p>
        <div className={styles['middle']}>
          <div className={styles['bar-container']}>
            <WsBar type={1} widthPercentage={product.star1} />
          </div>
        </div>
        <p className={`${styles['side']} ${styles['right']}`}>
          {' '}
          {product.star1}%
        </p>
      </div>
      <div className={styles['btnbx']}>
        <WsButton
          className={`${styles['btnNew']} ${styles['login']}`}
          onClick={handleModal}
        >
          Write A Review
        </WsButton>
      </div>
    </>
  );
};

export default LeftReview;
