import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import styles from './style.module.scss';

const ProductCardSkeleton = () => {
  return (
    <div className={styles['product-skeleton-card']}>
      <div className={styles['image-wrapper']}>
        <Skeleton className={styles['image']} />
      </div>
      <div className={styles['text-content']}>
        <Skeleton width={`90%`} height={20} />
        <div className={styles['price-row']}>
          <Skeleton width={60} height={20} />
          <Skeleton width={50} height={20} />
          <Skeleton width={40} height={20} />
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
