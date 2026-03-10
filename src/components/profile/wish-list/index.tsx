import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bounce, toast } from 'react-toastify';

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import { getWishData, removeWishlist } from '@/store/features/wishListsSlice';
import formatCurrency, {
  extractProductName,
  extractProductType,
} from '@/utils/common';
import { istDate, trackEvent } from '@/utils/webEngage';
import style from './style.module.scss';
interface Props {
  // Define the props for your component here
}

const WishList: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData) ?? [];
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [wishlist]);

  const handleWishlist = async (id: number, item: any) => {
    const post = { productId: `${id}` };
    await dispatch(removeWishlist(post));
    try {
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackEvent('Removed from Wishlist', {
          'Product ID': String(id),
          'Product Name': item.name,
          'Availability': item.quantity > 0 ? 'Out of stock' : 'In Stock',
          'isBundle': item.isBundle ? true : false,
          'Quantity': item.quantity,
          'Brand': item.brand,
          'MRP': Number(item.price),
          'List Price': Number(item.special_price),
          'List Discount': Number(item.price) - Number(item.special_price),
          'Currency': 'INR',
          'Image': [item.image],
          'Source': 'Wishlist page',
          'Page URL': item.url,
          action: 'Removed from Wishlist',
          timestamp: istDate()
        })
      }
    } catch (error) {
      console.error('Webengage Event for wishlist error')
    }
  };
  const perOff = (product: any) =>
    (((product.price - product.special_price) / product.price) * 100).toFixed(
      0
    );
  const handleAddToCartClick = async (product: any) => {
    const item = {
      product_id: product.product_id,
      name: product.name,
      special_price: product.special_price,
      price: product.price,
      quantity: 1,
      flat_off: product.flat_off,
      image: product.image,
      url: product.url,
      productType: product?.furnitureType || '',
      primary_category: product?.primary_category || '',
      sku: product?.sku || product.product_id,
    };
    dispatch(addItem(item));
    const post = {
      quantity: item.quantity?.toString(),
      productId: item.product_id?.toString(),
      comboId: '0',
    };
    dispatch(addtoCart(post));
    toast.success(
      <div className={style['toast-content']}>
        <div className={style['toast-left']}>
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
        <div className={style['toast-right']}>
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
    handleWishlist(product.product_id, item);
  };
  return (
    <section className="myaccount-right" style={{ position: 'relative' }}>
      <div className={style.orderSection}>
        <div className={style.cardheader}>
          <div className={style.leftside}>
            <h3>Wishlist</h3>
            <p>Your Favorites, All In One Place</p>
          </div>
        </div>

        {/* wish */}
        {loading && (
          <div
            style={{
              display: 'flex',
              // minHeight: '400px',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              zIndex: 99,
              position: 'absolute',
              background: 'rgba(255, 255, 255, 0.4)',
            }}
          >
            <WsStaticImage
              width={160}
              height={30}
              alt="Loading..."
              src={'/images/30.gif'}
              quality={75}
            />
          </div>
        )}

        {wishlist.length > 0 ? (
          <div className={style.cardbody}>
            {wishlist?.map((item: any, i: any) => (
              <div className={style.card} key={i}>
                <Link href={'/product/' + item.url} aria-label="product-image">
                  <WsImage
                    src={item?.image}
                    key={item?.image}
                    alt={item.alt}
                    width={150}
                    height={100}
                    // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 750, 650)}`}
                    quality={75}
                    // loading={'lazy'}
                    priority={false}
                    className={style.productImage}
                    title={item.name}
                  />
                </Link>
                <div className={style.productInfo}>
                  <Link href={'/product/' + item.url} title={item.name}>
                    <h2>{extractProductName(item.name)}</h2>
                  </Link>
                  <p>{extractProductType(item.name)}</p>
                  {item.rating > 0 && (
                    <div className={style.rating}>
                      <span className={style.ratingValue}>
                        {item.star} <span className={style.star}>★</span>
                      </span>

                      <span className={style.reviews}>
                        {item.rating}
                        {/* & {item.total_review} Reviews */}
                      </span>
                    </div>
                  )}
                  <div className={style.priceSection}>
                    <span className={style.currentPrice}>
                      {formatCurrency(item.special_price)}
                    </span>
                    <span className={style.originalPrice}>
                      {formatCurrency(item.price)}
                    </span>
                    <span className={style.discount}>{perOff(item)}% OFF</span>
                  </div>
                </div>
                <div className={style.buttons}>
                  <button
                    className={`${style.addToCartButton} ${item.quantity === 0 ? style.disabledButton : ''}`}
                    onClick={() => handleAddToCartClick(item)}
                    disabled={item.quantity == 0}
                  >
                    Add to Cart
                  </button>
                  <button
                    className={style.removeButton}
                    onClick={() => handleWishlist(item.product_id, item)}
                    title="Remove from wishlist"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={style.cardbody}>
            <div className={style['empty-wishlist']}>
              <figure>
                {' '}
                <WsStaticImage
                  src="images/blank-wishlist.svg"
                  alt="hoverimg"
                  quality={75}
                  width={150}
                  height={150}
                  // loading={'lazy'}
                  priority={false}
                  className='mx-auto block'
                />
              </figure>
              <p>You Haven't Added Any Item To Your Wishlist</p>
              <Link href="/" className={style['btn-common']}>
                Start Exploring
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WishList;
