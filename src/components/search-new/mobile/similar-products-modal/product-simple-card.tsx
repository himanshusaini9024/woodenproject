import Link from 'next/link';
import styles from './style.module.scss';
import formatCurrency from '@/utils/common';
import WsImage from '@/components/common/WsImage';

interface ProductsProps {
  product: any;
}

const ProductCard: React.FC<ProductsProps> = ({ product }) => {
  const perOff = (
    ((product.price - (product.special_price - product.flat_off)) /
      product.price) *
    100
  ).toFixed(0);

  return (
    <div className="wdCol">
      <div className={styles['fabric-sofas-view-card']}>
        <div className={styles['fabric-sofas-view-img']}>
          <Link href={`/product/${product.url}`}>
            <WsImage
              src={product.image}
              // src={`${imageBaseUrl}${product.image}`}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(product.image, 750, 650)}`}
              alt="hoverimg"
              quality={75}
              width={240}
              height={210}
              loading="lazy"
              customerLoader={false}
            />
          </Link>
        </div>

        {product.sale_status != 0 && parseInt(perOff) <= 50 && (
          <div className={styles['best-seller']}>
            <label className={styles['seller-btn']}>Best Seller</label>
          </div>
        )}

        {/* {parseInt(perOff) > 50 && (
          <div className={styles['best-seller']}>
            <WsStaticImage
              src="images/category-new/tag.svg"
              alt="tag"
              width={103}
              height={32}
            />
            <label>{`${perOff}%`}</label>
          </div>
        )} */}

        {/* {product.pro &&
            <div className={styles.bestseller}>
              <label className={`${styles.sellerbtn} ${styles.new}`}>New </label>
            </div>

          } */}
        {/* <Link href={'#'} className={styles['wishlist-icon']}>
            <WsStaticImage
            src="/images/header/Wishlist-img.svg"
            alt="wishlist-icon.svg"
            quality={75}
            width={24}
            height={24}
          />
        </Link> */}

        <div className={styles['fabric-sofas-view-text']}>
          <Link href={`/product/${product.url}`}>
            <p>{product.name}</p>
          </Link>
          {/* <Link href={'brands/wooden-street'}>
            <span className={styles['brand-name']}>{product.brand}</span>
          </Link> */}
          {product?.flat_off > 0 && (
            <div className={`${styles['today-deal-div']}`}>
              <span className={styles['today-deal']}>Today’s Deal</span>{' '}
            </div>
          )}
          <h4>
            {formatCurrency(product?.special_price - product?.flat_off)}
            <del className={styles['off-price']}>
              {formatCurrency(product.price)}
            </del>
            {perOff != '0' && (
              <span className={styles['discount-off']}>{perOff}% off</span>
            )}
          </h4>
          {product.star > 0 && (
            <div className={styles['star-div']}>
              <ul className={styles['star-list']}>
                <div className={styles['star']}>
                  {product.star}
                  <span className={styles['star-text']}>
                    <svg
                      stroke="#F9763A"
                      fill="#F9763A"
                      strokeWidth="1"
                      viewBox="0 0 24 24"
                      width="11"
                      height="11"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                    </svg>
                  </span>
                </div>
                {/* <Rating
                  initialValue={product.star}
                  allowFraction={true}
                  readonly
                  size={16}
                  fillColor={'#F9763A'}
                  SVGstorkeWidth={1}
                  SVGstrokeColor={'#F9763A'}
                  emptyColor={'#FFFFFF'}
                /> */}
                <li>
                  <span>({product.rating})</span>
                </li>
              </ul>
            </div>
          )}

          {/* <span className={styles['today-deal']}>Today’s Deal</span> */}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
