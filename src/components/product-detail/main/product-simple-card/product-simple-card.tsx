import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import { AppDispatch } from '@/store';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, { addCoordinatesToImagePath } from '@/utils/common';
import { useRouter } from 'next/router';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface ProductsProps {
  product: any;
  onClose: () => void;
}

const ProductCard: React.FC<ProductsProps> = ({ product }) => {
  const [wished, setWish] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const perOff = (
    ((product.price - (product.special_price - product.flat_off)) /
      product.price) *
    100
  ).toFixed(0);
  useEffect(() => {
    const flag = wishlist?.includes(product?.product_id);
    flag !== wished && setWish(flag);
  }, [product, wishlist]);

  const toggleWishlist = async (e?: any) => {
    e?.preventDefault();
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const router = useRouter();

  const enhancedProduct = useEnhancedProduct(product);

  const { addToCart } = useAddToCart();

  return (
    <div className="wdCol">
      <div
        className={`${styles['fabric-sofas-view-card']} ${styles['similar-products-card']}`}
      >
        <div className={styles['fabric-sofas-view-img']}>
          <CustomLink
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${product.url}`}
            target="_blank"
          >
            <WsImage
              // src={product.image}
              // src={`${imageBaseUrl}${product.image}`}
              src={`cache/${addCoordinatesToImagePath(product?.image, 750, 650)}`}
              alt="hoverimg"
              quality={100}
              width={500}
              height={500}
              customerLoader={false}
            />
          </CustomLink>
          <div className={styles['quick-view-hover']}>
            <WsButton
              className="btn btn-primary quickview-btn"
              onClick={() => {
                if (isAddedToCart) {
                  router.push('/cart');
                } else {
                  addToCart(enhancedProduct, 1, true);
                  setIsAddedToCart(true);
                }
              }}
            >
              {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
            </WsButton>
          </div>
        </div>

        {product.sale_status != 0 && parseInt(perOff) <= 50 && (
          <div className={styles['best-seller']}>
            <label className={styles['seller-btn']}>Best Seller</label>
          </div>
        )}

        {/* {parseInt(perOff) > 50 && (
          <div className={styles['best-seller']}>
            <WsStaticImage
              src={'/images/category-new/tag.svg'}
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
        <a className={styles['wishlist-icon']} onClick={toggleWishlist}>
          <WsStaticImage
            src={`/images/header/Wishlist-${wished ? 'img-active' : 'dark'}.svg`}
            alt="wishlist-icon.svg"
            quality={100}
            width={24}
            height={24}
            key={`wishlist-${product?.product_id}-${wished}`}
          />
        </a>

        <div className={styles['fabric-sofas-view-text']}>
          <CustomLink
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${product.url}`}
            target="_blank"
          >
            <p>{product.name}</p>
          </CustomLink>
          {/* <CustomLink href={'/brands/wooden-street'}>
            <span className={styles['product-brand']}>{product.brand}</span>
          </CustomLink> */}
          <div className={styles['star-div']}>
            {product?.rating > 0 && (
              <ul className={styles['star-list']}>
                <Rating
                  initialValue={product.star}
                  allowFraction={true}
                  readonly
                  size={16}
                  fillColor={'#f9763a'}
                  SVGstorkeWidth={1}
                  SVGstrokeColor={'#f9763a'}
                  emptyColor={'#FFFFFF'}
                />
                <li>
                  <span>({product.rating})</span>
                </li>
              </ul>
            )}
          </div>

          {product?.flat_off > 0 && (
            <div className={styles['ship']}>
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
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
