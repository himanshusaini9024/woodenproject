import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import {
  /* clearCart, */ removeItem,
  updateQuantity,
} from '@/store/features/cartSlice';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, {
  extractProductName,
  extractProductType,
  sumValuesByKey,
} from '@/utils/common';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './style.module.scss';
const QtyInc = dynamic(() => import('@/components/common/qty-inc'));
interface Props {
  // Define the props for your component here
}

const Main: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const { items } = useSelector((state: RootState) => state.cart);
  const totalQty = sumValuesByKey(items, 'quantity');

  const handleQuantityChange = (product_id: number, quantity: number) => {
    dispatch(updateQuantity({ product_id: product_id, quantity: quantity }));
  };

  const removeCartItem = (product_id: number) => {
    dispatch(removeItem(product_id));
  };
  const handleWishlist = async (product_id: number) => {
    const post = { productId: `${product_id}` };
    if (wishlist?.includes(product_id)) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  return (
    <>
      <div className={styles['main']}>
        <div className={styles['title']}>
          <div className={styles['heading']}>
            My Cart <span className={styles['cart-count']}>({totalQty})</span>
          </div>
          <div className={styles['deliver-center']}>
            <WsStaticImage
              src={'/images/cart/location.svg'}
              alt="location"
              width={18}
              height={18}
              quality={75}
              // loading="lazy"
            />
            Deliver To
            <div className={styles['search-by-pin']}>
              <label></label>
              <input
                type="text"
                placeholder="380055:AHMEDABAD"
                id="pincode"
                className={styles['pincode']}
                maxLength={6}
                pattern="[0-9]{6}"
                disabled
              />
              <button
                type="button"
                id="check-btn"
                className={styles['check-btn']}
              >
                change
              </button>
            </div>
          </div>
        </div>

        <div className={styles['shopping-info']}>
          {items.map((item: any, key: number) => (
            <div className={styles['product-info']} key={key}>
              <div className={styles['product-image']}>
                <Link href={`/product/${item.url}`} aria-label="product-image">
                  <WsImage
                    src={item?.image}
                    // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
                    width={100}
                    height={100}
                    quality={75}
                    // loading="lazy"
                    alt={item.name}
                    title={item.name}
                  />
                </Link>
              </div>
              <div className={styles['product-detail']}>
                <Link
                  href={`/product/${item.url}`}
                  title={item.name}
                  className={styles['product-name']}
                >
                  {extractProductName(item.name)}{' '}
                </Link>
                <small>{extractProductType(item.name)}</small>

                <div className={styles['quantity-wrpr']}>
                  {/* <span>Quantity </span> */}

                  <QtyInc
                    min={1}
                    max={10}
                    onQuantityChange={(quantity) =>
                      handleQuantityChange(item.product_id, quantity)
                    }
                    defaultValue={item.quantity}
                  />
                  {/* Quantity input fields removed as per original comment */}
                </div>
                <div className={styles['price']}>
                  <strong>
                    {' '}
                    {formatCurrency(
                      (item.special_price - item.flat_off) * item.quantity
                    )}{' '}
                  </strong>{' '}
                  <del>{formatCurrency(item.price * item.quantity)}</del>{' '}
                  <p className={styles['new_price']}>
                    {(
                      ((item.price - item.special_price) / item.price) *
                      100
                    ).toFixed(0)}
                    % OFF
                  </p>
                  <div className={styles['discount-code']}>
                    <WsStaticImage
                      src={'/images/cart/coupon.svg'}
                      alt="coupon"
                      width={29}
                      height={29}
                      quality={75}
                      // loading="lazy"
                    />
                    <p>Coupon Applied</p>
                    <span>
                      You've saved{' '}
                      {formatCurrency(
                        (item.price - (item.special_price - item.flat_off)) *
                          item.quantity
                      )}{' '}
                      on this order!
                    </span>
                  </div>
                </div>
                <div className={styles['prod_remove']}>
                  <p
                    className={`${styles['wishlist-btn']} ${styles['cartbtn']}`}
                    title="Move to Wishlist"
                    onClick={() => handleWishlist(item.product_id)}
                  >
                    <Image
                      src={`/images/cart/wishlist${wishlist?.includes(item.product_id) ? '-active' : ''}.svg`}
                      alt="location"
                      width={18}
                      height={18}
                      quality={75}
                      // loading="lazy"
                    />
                    {wishlist?.includes(item.product_id)
                      ? 'Saved'
                      : 'Save For Later'}
                  </p>
                  <p
                    className={`${styles['cartbtn']} ${styles['delete-btn']}`}
                    title="Remove"
                    onClick={() => removeCartItem(item.product_id)}
                  >
                    <WsStaticImage
                      src={'/images/cart/delete.svg'}
                      alt="delete"
                      width={18}
                      height={18}
                      quality={75}
                      // loading="lazy"
                    />
                    Remove
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Main;
