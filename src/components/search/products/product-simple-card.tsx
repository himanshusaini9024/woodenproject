import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import { Bounce, toast } from 'react-toastify';

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency from '@/utils/common';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface ProductsProps {
  product: any;
  onClose: () => void;
}

const ProductCard: React.FC<ProductsProps> = ({ product }) => {
  const router = useRouter();
  const [wished, setWish] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const perOff = (
    ((product.price - product.special_price) / product.price) *
    100
  ).toFixed(0);
  useEffect(() => {
    const flag = wishlist?.includes(product?.product_id);
    setWish(flag);
  }, [product, wishlist]);

  const toggleWishlist = async () => {
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const handleAddToCartClick = async () => {
    if (isAddedToCart) {
      router.push('/cart');
    } else {
      const item = {
        product_id: product.product_id,
        name: product.name,
        special_price: product.special_price,
        price: product.price,
        quantity: 1,
        flat_off: perOff,
        image: product.image,
        url: product.url,
        comboId: product.comboId,
        productType: product?.furnitureType || '',
        primary_category: product?.primary_category || '',
        sku: product?.sku || product.product_id,
      };
      dispatch(addItem(item));
      const post = {
        quantity: item.quantity?.toString(),
        productId: item.product_id?.toString(),
        comboId: item.comboId ? item.comboId.toString() : '0',
      };
      dispatch(addtoCart(post));
      setIsAddedToCart(true);
      toast.success(
        <div className={styles['toast-content']}>
          <div className={styles['toast-left']}>
            <WsImage
              src={item?.image}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
              alt="hoverimg"
              quality={75}
              width={50}
              height={50}
              // loading={'lazy'}
              priority={false}
            />
          </div>
          <div className={styles['toast-right']}>
            <span>{item.name} added to cart</span>
            <br />
            <Link href="/cart">Go to cart</Link>
          </div>
        </div>,
        {
          position: 'top-right',
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Bounce,
        }
      );
    }
  };

  return (
    <div className="wdCol">
      <div className={styles['fabric-sofas-view-card']}>
        <div className={styles['fabric-sofas-view-img']}>
          <Link href={`product/${product.url}`}>
            <WsImage
              src={product.image}
              // src={`${imageBaseUrl}${product.image}`}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(product.image, 750, 650)}`}
              alt="hoverimg"
              quality={75}
              width={500}
              height={500}
              // loading="lazy"
            />
          </Link>
          <div className={styles['quick-view-hover']}>
            <WsButton
              className="btn btn-primary quickview-btn"
              onClick={handleAddToCartClick}
              // onClick={() => setIsModalOpen(true)}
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
            src={`/images/header/Wishlist-img${wished ? '-active' : ''}.svg`}
            alt="wishlist-icon.svg"
            quality={75}
            width={24}
            height={24}
          />
        </a>

        <div className={styles['fabric-sofas-view-text']}>
          <Link href={`/product/${product.url}`}>
            <p>{product.name}</p>
          </Link>
          <Link href={'/brands/wooden-street'}>
            <h5>{product.brand}</h5>
          </Link>
          <div className={styles['star-div']}>
            {product?.rating > 0 && (
              <ul className={styles['star-list']}>
                <Rating
                  initialValue={product.star}
                  allowFraction={true}
                  readonly
                  size={16}
                  fillColor={'#E27A34'}
                  SVGstorkeWidth={1}
                  SVGstrokeColor={'#E27A34'}
                  emptyColor={'#FFFFFF'}
                />
                <li>
                  <span>({product.rating})</span>
                </li>
              </ul>
            )}
          </div>

          {/* <span className={styles['today-deal']}>Today’s Deal</span> */}

          <h4>
            {formatCurrency(product.special_price)}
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
