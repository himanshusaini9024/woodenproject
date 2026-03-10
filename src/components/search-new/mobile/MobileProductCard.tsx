import WsStaticImage from '@/components/common/WsStaticImage';
import formatCurrency from '@/utils/common';
import Link from 'next/link';
import { memo } from 'react';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import ProductCardImage from '../ProductCardImage';
import SimilarProducts from '../similar-products';
import styles from './style.module.scss';

interface ProductsProps {
  product: any;
  toggleWishlist: () => void;
  wished: boolean;
  imageArray: any;
  setIsSimilarModalOpen: (isOpen: boolean) => void;
  perOff: any;
}
const MobileProductCard: React.FC<ProductsProps> = ({
  product,
  toggleWishlist,
  wished,
  imageArray,
  setIsSimilarModalOpen,
  perOff,
}) => {
  return (
    <div className="wdCol" data-productid={product?.uniqueId}>
      <div className={styles['fabric-sofas-view-card']}>
        <div className={styles['fabric-sofas-view-img']}>
          <Link href={product?.productUrl ?? '/'}>
            <ProductCardImage
              src={product?.imageUrl[0]}
              alt={product?.alt ?? product?.title}
              sizes="100vw"
              style={{ height: '100%', width: '100%' }}
              quality={75}
              key={product?.product_id}
            />
          </Link>
        </div>
        {product.badge && (
          <div className={styles['best-seller']}>
            <label
              className={`${styles['seller-btn']} ${product.badge === 'new' ? styles['new'] : ''}`}
            >
              {product.badge}
            </label>
          </div>
        )}

        <span
          onClick={toggleWishlist}
          className={`${styles['wishlist-icon']} ${!wished ? styles['wishlist-inactive-icon'] : ''}`}
        >
          <WsStaticImage
            src={`/images/header/Wishlist-${wished ? 'img-active' : 'dark'}.svg`}
            alt="wishlist"
            quality={75}
            width={24}
            height={24}
            key={`wishlist-${product?.uniqueId}-${wished}`}
          />
        </span>

        <div className={styles['fabric-sofas-view-text']}>
          <Link href={product.productUrl ?? '/'}>
            <h3>{product.title}</h3>
          </Link>
          {/* <Link href={product?.brand_url ?? '/'} className={styles['by-brand']}>
            <span className={styles.brandTitle}>By {product.brand}</span>
          </Link> */}

          {product?.flat_off > 0 && (
            <div className={`${styles['today-deal-div']}`}>
              <span className={styles['today-deal']}>Today’s Deal</span>{' '}
            </div>
          )}

          <p className={styles.productDetails}>
            <span className={styles.price}>
              {formatCurrency(product.sellingPrice - product.flat_off)}
            </span>
            <del className={styles['off-price']}>
              {formatCurrency(product?.price)}
            </del>
            <span className={styles['discount-off']}>{perOff}% off</span>
          </p>
          <div className={styles['star-div']}>
            <ul className={styles['star-list']}>
              {product.star > 0 && (
                <>
                  <div className={styles['star']}>
                    {product.star}{' '}
                    <Rating
                      iconsCount={1}
                      initialValue={1}
                      readonly
                      size={11}
                      fillColor={'#F9763A'}
                      SVGstorkeWidth={1}
                      SVGstrokeColor={'#F9763A'}
                      emptyColor={'#FFFFFF'}
                    />
                  </div>
                  {product.rating && (
                    <li>
                      <span>({product.rating}) </span>
                    </li>
                  )}
                </>
              )}
            </ul>
            <SimilarProducts
              imageArray={imageArray}
              maxVisibleImages={2}
              onClick={() => setIsSimilarModalOpen(true)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(MobileProductCard);
