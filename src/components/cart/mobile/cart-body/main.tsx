import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import {
  removeFromCart,
  removeItem,
  updateCart,
  updateQuantity,
} from '@/store/features/cartSlice';
import { getAllProducts } from '@/store/features/commonSlice';
import { showLoginModal } from '@/store/features/loginSlice';
import {
  addWishlist,
  getWishData,
  getWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, {
  extractProductName,
  extractProductType,
  getCookie,
  sumValuesByKey,
} from '@/utils/common';
import { istDate, trackEvent } from '@/utils/webEngage';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Slide, toast } from 'react-toastify';
import { FrequentlyBought } from '../../FrequentlyBought';
import styles from './style.module.scss';
import { trackNitroEvent } from '@/utils/nitro';
const QtyInc = dynamic(() => import('@/components/common/qty-inc'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
interface Props {
  setShowNotification: any;
  isUserAuthorized: any;
  getPriceDetails: any;
  totals: any;
  // Define the props for your component here
}

const RemoveCartItemConfirm = dynamic(import('./remove-cart-item-confirm'));

const Main: React.FC<Props> = ({
  setShowNotification,
  isUserAuthorized,
  getPriceDetails,
  /* Destructure props here */
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const { items } = useSelector((state: RootState) => state.cart);
  const [removedItem, setRemovedItem] = useState<{
    open: boolean;
    item: number;
    product: any;
  }>({
    open: false,
    item: 0,
    product: {},
  });

  const [couponDiscount, setCouponDiscount] = useState([]);
  const priceDetails = useSelector(getAllProducts);
  const productDetails = priceDetails?.products;
  const productList = isUserAuthorized ? priceDetails?.products || [] : items;
  const totalQty = sumValuesByKey(productList, 'quantity');
  const freqB = priceDetails?.freqB;
  const perc = priceDetails?.percBought;

  const getCouponDiscount = (data: any) => {
    return data?.reduce((acc: any, item: any) => {
      const discount = Math.ceil(item.prices);
      acc[item.productId] = discount;
      return acc;
    }, {});
  };

  useEffect(() => {
    if (priceDetails?.couponApplied && priceDetails.isValidCoupon === false) {
      trackEvent('Coupon Code Failed', {
        'Coupon Code': priceDetails.couponApplied,
        Source: 'Website',
        'Page URL': window.location.href,
        Timestamp: istDate(),
        Reason: priceDetails.couponMessage || '',
      });
    }
  }, [priceDetails?.couponApplied, priceDetails?.isValidCoupon]);

  useEffect(() => {
    if (isUserAuthorized) {
      dispatch(getWishlist()); // Call the API every time component renders
    }
  }, [dispatch, isUserAuthorized]); // Run when isUserAuthorized changes

  useEffect(() => {
    setCouponDiscount(getCouponDiscount(priceDetails.products));
  }, [productList, priceDetails, dispatch]);

  const handleQuantityChange = async (product_id: number, quantity: number) => {
    dispatch(updateQuantity({ product_id, quantity }));
    const item = productList.find((x: any) => x.productId === product_id);
    if (item && quantity !== item.quantity) {
      const post = {
        productId: product_id.toString(),
        quantity: quantity.toString(),
      };

      try {
        if (isUserAuthorized) {
          await dispatch(updateCart(post));
          getPriceDetails(); // Call after successful response
        }
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        try {
          trackEvent('Cart item Updated ', {
            ...post,
            time: istDate(),
          });

          trackEvent('Cart Updated', {
            'Product Details': priceDetails.products,
            'Total Amount': parseFloat(priceDetails.priceToBePaid),
            'No. Of Products': priceDetails.products.length,
            Source: 'website',
            'Page URL': 'cart page',
          });
        } catch (error) {
          console.error('Web Engage cart  error');
        }
      }
      if (typeof window.nitro !== 'undefined' && window.nitro) {
        try {
          trackNitroEvent('orders-updated', {
            'Product Details': priceDetails.products,
            'Total Amount': parseFloat(priceDetails.priceToBePaid),
            'No. Of Products': priceDetails.products.length,
            Source: 'website',
            'Page URL': 'cart page',
          });
        } catch (error) {
          console.error('nitro');
        }
      }
    }
  };

  const handleRemoveConfirm = async () => {
    setRemovedItem({ item: 0, open: false, product: {} });

    // dispatch(removeItem(removedItem.item));
    // dispatch(removeFromCart({ productId: removedItem.item.toString() }));

    dispatch(removeItem(removedItem.item));

    try {
      if (isUserAuthorized) {
        await dispatch(
          removeFromCart({ productId: removedItem.item.toString() })
        );
        getPriceDetails(); // Call after successful response
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackEvent('Removed From Cart ', { 
          'product_id': removedItem.product.product_id,    // Product ID -> product_id
          'title': removedItem.product.name,                       // Product Name -> title
          // "L3 Category Name": removedItem.product.primary_category,
          Availability: 'In Stock',
          isBundle: false,
          isSample: false,
          quantity: removedItem.product.quantity,    // Quantity -> quantity
          MRP: parseFloat(removedItem.product.price),
          'List Discount':
            parseFloat(removedItem.product.price) -
            parseFloat(removedItem.product.special_price),
          'List Price': parseFloat(removedItem.product.special_price),
          Currency: 'INR',
          image: [removedItem.product.image],          // Image -> image

          Source: 'Website',
          'Page URL': 'cart page',

          time: istDate(),
        });
      } catch (error) {
        console.error('Web Engage cart  error');
      }
    }
     if (typeof window.nitro !== 'undefined' && window.nitro) {
          try {
            trackNitroEvent('orders-updated', {
              'Product Details': priceDetails.products,
              'Total Amount': parseFloat(priceDetails.priceToBePaid),
              'No. Of Products': priceDetails.products.length,
              Source: 'website',
              'Page URL': 'cart page',
            });
    
            trackNitroEvent('removefromcart', {
              'product_id': removedItem.item.toString(),      // Product Id -> product_id
            });
          } catch (error) {
            console.error('nitro');
          }
        }
  };

  const removeCartItem = (product_id: number, product: any) => {
    setRemovedItem({ item: product_id, open: true, product: product });
  };

  const handleWishlist = async (item: any) => {
    const product_id = item.productId;
    if (getCookie('woodenstreetUserAuthToken')) {
      const post = { productId: `${product_id}` };
      await dispatch(addWishlist(post));
      setShowNotification({
        show: true,
        message: 'You’ve successfully modified your shopping cart.',
      });
      toast.success(
        <p className="font-pangramregular text-sm">
          Item Has Been Successfully Saved For Later
        </p>,
        {
          position: 'bottom-center',
          closeButton: false,
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Slide,
          bodyClassName:
            'flex justify-center items-center !grow-0 gap-1 !m-auto !px-2 !py-2',
          style: { margin: '12px', padding: '0', borderRadius: '8px' },
        }
      );
      setTimeout(() => setShowNotification({ show: false, message: '' }), 3000);
      dispatch(removeItem(product_id));
      dispatch(removeFromCart({ productId: product_id.toString() })).then(
        () => isUserAuthorized && getPriceDetails()
      );
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        try {
          if (typeof window.webengage !== 'undefined' && window.webengage) {
            trackEvent('Save for Later', {
              'Product ID': item.product_id,
              'Product Name': item.name,
              Availability: item.qty === 0 ? 'Out of stock' : 'In Stock',
              isBundle: item.isBundle ?? false,
              Quantity: item.cartQuantity,
              Brand: item.brand ?? '',
              MRP: Number(item.price ?? 0),
              'List Discount': item.discount ?? 0,
              'List Price': Number(item.special_price ?? ''),
              Currency: 'INR',

              'Page URL': window.location.href,
              timestamp: istDate(),
              Image: [item.imageArray ?? item.image],
            });
          }
        } catch (error) {
          console.error('Web Engage cart  error');
        }
      }
    } else dispatch(showLoginModal());
  };

  const handleRemoveConfirmClose = () => {
    setRemovedItem({ open: false, item: 0 });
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
          </div>
        </div>
        {productDetails?.map((item: any, key: number) => (
          <div
            className={styles['shopping-info']}
            key={key}
            data-productid={item.productId}
          >
            <div className={styles['product-info']}>
              <div className={styles['product-info-top']}>
                <div className={styles['product-image']}>
                  <Link href={item.url} aria-label="product-image">
                    <WsImage
                      src={item?.image}
                      // src={`cache/${addCoordinatesToImagePath(item?.image, 100, 100)}`}
                      // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
                      width={100}
                      height={100}
                      quality={75}
                      alt={item.name}
                      title={item.name}
                      key={item.productId}
                    />
                  </Link>
                </div>
                <div className={styles['product-detail']}>
                  <Link
                    href={item.url}
                    title={item.name}
                    className={styles['product-name']}
                  >
                    {extractProductName(item.name)}{' '}
                  </Link>
                  <small>{extractProductType(item.name)}</small>
                  {item.qty === 0 && (
                    <p className="text-red-600 mt-1">Out of Stock</p>
                  )}
                  <div className={styles['quantity-wrpr']}>
                    {/* <span>Quantity </span>z */}

                    <QtyInc
                      min={1}
                      max={10}
                      onQuantityChange={(quantity) =>
                        handleQuantityChange(item.productId, quantity)
                      }
                      defaultValue={item.cartQuantity || item.quantity}
                      key={item.productId || item.product_id}
                    />
                    {/* Quantity input fields removed as per original comment */}
                  </div>

                  {item?.flat_off > 0 && (
                    <p className={styles['todaydeal']}>Today's Deal</p>
                  )}
                  <div className={styles['price']}>
                    <strong>
                      {formatCurrency(
                        (parseFloat(item.special_price) - item.flat_off || 0) *
                          item.cartQuantity
                      )}
                    </strong>

                    {Number(
                      (
                        ((parseFloat(item.price) -
                          (parseFloat(item.special_price) - item.flat_off ||
                            0)) /
                          parseFloat(item.price)) *
                        100
                      ).toFixed(0)
                    ) > 0 && (
                      <>
                        <del>
                          {formatCurrency(
                            parseFloat(item.price) * item.cartQuantity
                          )}
                        </del>
                        <p className={styles['new_price']}>
                          {(
                            ((parseFloat(item.price) -
                              (parseFloat(item.special_price) - item.flat_off ||
                                0)) /
                              parseFloat(item.price)) *
                            100
                          ).toFixed(0)}
                          % OFF
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {Number(
                (
                  ((parseFloat(item.price) -
                    (parseFloat(item.special_price) - item.flat_off || 0)) /
                    parseFloat(item.price)) *
                  100
                ).toFixed(0)
              ) > 0 && (
                <div className={styles['discount-code']}>
                  <WsStaticImage
                    src={'/images/cart/coupon.svg'}
                    alt="coupon"
                    width={29}
                    height={29}
                    quality={75}
                  />
                  <div className={styles['discount-left']}>
                    <p>Coupon Applied</p>
                    <span>
                      {`You've saved ${
                        item.productId && couponDiscount?.[item.productId]
                          ? formatCurrency(couponDiscount[item.productId])
                          : formatCurrency(0)
                      } on this order!`}
                    </span>
                  </div>
                </div>
              )}

              <div className={styles['prod_remove']}>
                <ul>
                  <li>
                    <p
                      className={`${styles['wishlist-btn']} ${styles['cartbtn']}`}
                      title="Move to Wishlist"
                      onClick={() => handleWishlist(item)}
                    >
                      <WsStaticImage
                        src={`/images/cart/wishlist${wishlist?.includes(item.productId) ? '-active' : ''}.svg`}
                        alt="wishlist"
                        width={18}
                        height={18}
                        quality={75}
                        key={`wishlist-${item.productId}`}
                      />
                      {wishlist?.includes(item.productId)
                        ? 'Saved'
                        : 'Save For Later'}
                    </p>
                  </li>
                  <li>
                    <p
                      className={`${styles['cartbtn']} ${styles['delete-btn']}`}
                      title="Remove"
                      onClick={() =>
                        removeCartItem(item.productId || item.product_id, item)
                      }
                    >
                      <WsStaticImage
                        src={'/images/cart/delete.svg'}
                        alt="delete"
                        width={18}
                        height={18}
                        quality={75}
                      />
                      Remove
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
      {freqB?.length > 0 && <FrequentlyBought data={freqB} perc={perc} />}
      {wishlist.length > 0 && (
        <Link
          href={`/account?type=wishlist`}
          className={styles['wishlist-box']}
        >
          You have {wishlist.length} product(s) saved for later.
        </Link>
      )}

      <WsModal
        isOpen={removedItem.open}
        onClose={handleRemoveConfirmClose}
        header={<b className={styles['title']}>Remove Item</b>}
        noClose
      >
        <RemoveCartItemConfirm
          handleRemoveConfirm={handleRemoveConfirm}
          handleRemoveConfirmClose={handleRemoveConfirmClose}
        />
      </WsModal>
    </>
  );
};

export default Main;
