import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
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
import styles from './style.module.scss';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const RemoveWishlistItemConfirm = dynamic(
  () => import('./remove-wishlist-item-confirm')
);

interface Props {
  handleshow?: () => void;
}

const WishListMobile: React.FC<Props> = ({ handleshow }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData) ?? [];
  const [loading, setLoading] = useState<boolean>(true);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [removedSuccess, setRemoveSuccess] = useState(false);
  const [removedItem, setRemovedItem] = useState<{
    open: boolean;
    item: number;
    product: any
  }>({ open: false, item: 0, product: {} });

  const handleWishlistRemove = async (id: number) => {
    setLoading(true);
    try {
      const result = await dispatch(
        removeWishlist({ productId: `${id}` })
      ).unwrap();

      if (result?.success) {
        setRemoveSuccess(true);
        setTimeout(() => {
          setRemoveSuccess(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Remove failed', error);
      toast.error('Failed to remove item from wishlist');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(false);
  }, [wishlist]);

  const perOff = (product: any) =>
    (((product.price - product.special_price) / product.price) * 100).toFixed(
      0
    );

  useEffect(() => {
    if (isAddedToCart) {
      router.push('/cart');
    }
  }, [isAddedToCart, router]);

  const handleAddToCartClick = async (product: any) => {
    // if (isAddedToCart) {
    //   router.push('/cart').then(() => {
    //     window.location.reload();
    //   });;
    // } else {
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
    dispatch(addtoCart(post)).then(() => {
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
      handleWishlistRemove(product.product_id);
      setIsAddedToCart(true);
      router.push('/cart');
    });
  };
  const handleRemoveConfirmClose = () => {
    setRemovedItem({ open: false, item: 0, product: {} });
  };

  const handleRemoveConfirm = () => {
    handleWishlistRemove(removedItem.item);
    setRemovedItem({ item: 0, open: false, product: removedItem.product });
    try {
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackEvent('Removed from Wishlist', {
          'Product ID': String(removedItem.item),
          'Product Name': removedItem.product.name,
          'Availability': removedItem.product.quantity > 0 ? 'Out of stock' : 'In Stock',
          'isBundle': removedItem.product.isBundle ? true : false,
          'Quantity': removedItem.product.quantity,
          'Brand': removedItem.product.brand,
          'MRP': Number(removedItem.product.price),
          'List Price': Number(removedItem.product.special_price),
          'List Discount': Number(removedItem.product.price) - Number(removedItem.product.special_price),
          'Currency': 'INR',
          'Image': [removedItem.product.image],
          'Source': 'Wishlist page',
          'Page URL': removedItem.product.url,
          action: 'Removed from Wishlist',
          timestamp: istDate()
        })
      }
    } catch (error) {
      console.error('Webengage Event for wishlist error')
    }
  };
  const removeWishlistItem = (product_id: number, item: any) => {
    setRemovedItem({ item: product_id, open: true, product: item });
  };

  return (
    <section className="myaccount-right">
      <div className={styles.orderSection}>
        <div className={styles.cardheader}>
          <div className={styles.leftside}>
            <span className={styles['menu-mobile-btn']}>
              <span onClick={handleshow}>
                <WsStaticImage
                  src="/images/account/back.svg"
                  alt="Back Arrow"
                  width={30}
                  height={30}
                />
              </span>
            </span>
            <h3>Edit Wishlist</h3>
          </div>
        </div>
        {removedSuccess && (
          <p className={styles['wishlist-remove-success']}>
            Success: You have modified your wishlist!
          </p>
        )}
        {loading ? (
          <div
            style={{
              display: 'flex',
              minHeight: '400px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <WsStaticImage
              width={160}
              height={30}
              alt="Loading..."
              src={'/images/30.gif'}
              quality={75}
            // loading="lazy"
            />
          </div>
        ) : wishlist.length > 0 ? (
          wishlist?.map((item: any, i: any) => (
            <div className={styles.card} key={i}>
              <div className={styles.productgruop}>
                <WsImage
                  src={item?.image}
                  key={item?.image}
                  // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 750, 650)}`}
                  // loading={'lazy'}
                  priority={false}
                  alt={item.name || 'wishlist-img'}
                  width={150}
                  height={100}
                  quality={75}
                  className={styles.productImage}
                />

                <div className={styles.productInfo}>
                  <Link href={item?.url}>{extractProductName(item.name)}</Link>
                  {/* <h2>{extractProductName(item.name)}</h2> */}
                  <p>{extractProductType(item.name)}</p>
                  {item.rating > 0 && (
                    <div className={styles.rating}>
                      <span className={styles.ratingValue}>
                        {item.star} <span className={styles.star}>★</span>
                      </span>

                      <span className={styles.reviews}>
                        {/* {item.rating} & {item.reviews} Reviews */}
                      </span>
                    </div>
                  )}
                  <div className={styles.priceSection}>
                    <span className={styles.currentPrice}>
                      {formatCurrency(item.special_price)}
                    </span>
                    <span className={styles.originalPrice}>
                      {formatCurrency(item.price)}
                    </span>
                    <span className={styles.discount}>{perOff(item)}% OFF</span>
                  </div>
                </div>
              </div>

              <div className={styles.wishActions}>
                <button
                  className={styles.btnoutlineprimary}
                  onClick={() => handleAddToCartClick(item)}
                >
                  <WsStaticImage
                    src={'/images/account/cart.svg'}
                    alt="cart"
                    height={24}
                    width={24}
                  />
                  {'Add to Cart'}
                </button>
                {/* {!isAddedToCart && ( */}
                <button
                  className={styles.download}
                  onClick={() => removeWishlistItem(item.product_id, item)}
                >
                  <WsStaticImage
                    src={'/images/account/Trash.svg'}
                    alt="Trash"
                    height={24}
                    width={24}
                  />
                  Remove
                </button>
                {/* )} */}
              </div>
            </div>
          ))
        ) : (
          <div className={styles.cardbody}>
            <div className={styles['empty-wishlist']}>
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
              <Link href="/" className={styles['btn-common']}>
                Start Exploring
              </Link>
            </div>
          </div>
        )}
        <WsModal
          isOpen={removedItem.open}
          onClose={handleRemoveConfirmClose}
          header={<b className={styles['title']}>Remove Item</b>}
          noClose
        >
          <RemoveWishlistItemConfirm
            handleRemoveConfirm={handleRemoveConfirm}
            handleRemoveConfirmClose={handleRemoveConfirmClose}
          />
        </WsModal>
      </div>
    </section>
  );
};

export default WishListMobile;
