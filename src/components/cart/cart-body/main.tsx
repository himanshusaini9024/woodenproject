'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import {
  addItem,
  addtoCart,
  removeFromCart,
  removeItem,
  updateCart,
  updateQuantity,
} from '@/store/features/cartSlice'; /* clearCart, */
import { checkPin } from '@/store/features/commonSlice';
import { getCustomerAddressData } from '@/store/features/customerAddressSlice';
import { getCustomerAddress } from '@/store/features/customerSlice';
import { showLoginModal } from '@/store/features/loginSlice';
import {
  getStoreLocation,
  setStorePincode,
} from '@/store/features/storeLocationSlice';
import {
  addWishlist,
  getWishData,
  getWishlist,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import Analytics from '@/utils/anylitics';
import formatCurrency, {
  extractProductName,
  extractProductType,
  formatAddress,
  getCookie,
  sumValuesByKey,
} from '@/utils/common';
import { istDate, trackEvent } from '@/utils/webEngage';
import { setCookie } from 'cookies-next';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { FrequentlyBought } from '../FrequentlyBought';
import styles from './style.module.scss';
import { trackNitroEvent } from '@/utils/nitro';
// import { downPriceSvg } from '@/components/CommonSvg';
// import { ArrowRight } from 'lucide-react';
const QtyInc = dynamic(() => import('@/components/common/qty-inc'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const SelectAddressModal = dynamic(() => import('./select-address-modal'));

interface Props {
  checkIsDeliveryAvailable: any;
  city: string;
  isUserAuthorized: any;
  orderPlacementAvailable: boolean;
  setOrderPlacementAvailable: (v: boolean) => void;
  getPriceDetails: any;
  totals: any;
  resetCity: any;
  priceDetails: any;
  // Define the props for your component here
}

const Main: React.FC<Props> = ({
  checkIsDeliveryAvailable,
  city,
  isUserAuthorized,
  orderPlacementAvailable,
  setOrderPlacementAvailable,
  getPriceDetails,
  // totals,
  resetCity,
  priceDetails,
  // totals,
  /* Destructure props here */
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const pin = getCookie('pincode');
  const cityName = getCookie('city');
  const [timer, setTimer] = useState<any>();
  const [pincode, setPincode] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [isCheck, setIsCheck] = useState(false);
  const [isCheckPin, setCheckPin] = useState(false);
  const [showUndo, setShowUndo] = useState(false);
  const wishlist = useSelector(getWishData); // Move useSelector to top level
  const [isShowPinErr, setShowPinErr] = useState(false);
  const [showWishList, setShowWishList] = useState(true);
  const [removedItem, setRemovedItem] = useState<any>({});
  const [addressDetail, setAddressDetail] = useState<any>({});
  const details: any = localStorage?.getItem('customerDetails');
  const { items } = useSelector((state: RootState) => state.cart);
  const [removedItemType, setRemovedItemTYpe] = useState<any>('');
  const [selectAddressModal, setSelectAddressModal] = useState(false);
  const { customer_id = '' } = details?.length > 0 ? JSON.parse(details) : {};
  const { myAddress, address_id } = useSelector(getCustomerAddress)?.[0] || {};
  const [showNotification, setShowNotification] = useState({
    show: false,
    message: '',
  });

  useEffect(() => {
    if (isUserAuthorized) {
      dispatch(getWishlist()); // Call the API every time component renders
      getPriceDetails();
    }
  }, [dispatch, isUserAuthorized]); // Run when isUserAuthorized changes

  // // const coupon = totals?.find((val: any) => val.code == 'coupon')?.value || 0;

  const getCouponDiscount = (data: any) => {
    return data?.reduce((acc: any, item: any) => {
      acc[item.productId] = item.couponDiscount;
      return acc;
    }, {});
  };

  const imageBaseUrl = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  const productList = isUserAuthorized ? priceDetails?.products || [] : items;
  const totalQty = sumValuesByKey(productList, 'quantity');

  const [couponDiscount, setCouponDiscount] = useState([]);
  const hasFiredRef = useRef(false);
  useEffect(() => {
    setCouponDiscount(getCouponDiscount(priceDetails.products));
  }, [priceDetails]);

  const productDetails = priceDetails?.products;
  useEffect(() => {
    if (hasFiredRef.current || !productList?.length) return;

    const fb: any = {
      content_ids: [],
      content_names: [],
      content_type: 'product',
      num_items: 0,
      value: 0,
      currency: 'INR',
      contents: [],
    };

    productList.forEach((product: any) => {
      fb.content_ids.push(product.sku);
      fb.content_names.push(product.name);
      fb.num_items += product.quantity;
      fb.value += Number(product.special_price) - Number(product.flat_off);

      fb.contents.push({
        id: product.sku,
        quantity: product.quantity,
        item_price: Number(product.special_price) - Number(product.flat_off),
      });
    });

    const timeout = setTimeout(() => {
      const fbqData = {
        type: 'track',
        event: 'view_cart',
        data: fb,
      };

      if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
        window.dataLayer.push(fbqData);
      }

      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq(fbqData.type, fbqData.event, fbqData.data);
      }

      hasFiredRef.current = true; // Prevent multiple firing
    }, 500); // Increased delay slightly for safety
    setIsLoading(false);
    return () => clearTimeout(timeout); // Clear timeout on unmount or re-run
  }, [priceDetails]);

  useEffect(() => {
    if (
      typeof window.webengage !== 'undefined' &&
      window.webengage &&
      priceDetails
    ) {
      try {
        const productImage = priceDetails?.products?.map((item) => {
          const firstImage = item.imageArray ? item.imageArray[0] : item.image;
          return firstImage ? `${imageBaseUrl}${firstImage}` : '';
        });
        setTimeout(() => {
          trackEvent('Cart Viewed', {
            'No. Of Products': priceDetails?.products?.length,
            'Total Amount': parseFloat(priceDetails?.priceToBePaid),
            'Product Details': priceDetails?.products,
            Source: 'website',
            'Page URL': 'cart page',
            'Product Image': productImage,
          });
        }, 1500);
      } catch (error) {
        console.error('Web Engage cart error');
      }
    }
    if (typeof window.nitro !== 'undefined' && window.nitro && priceDetails) {
      try {
        const productImage = priceDetails?.products?.map((item) => {
          const firstImage = item.imageArray ? item.imageArray[0] : item.image;
          return firstImage ? `${imageBaseUrl}${firstImage}` : '';
        });
        setTimeout(() => {
          trackNitroEvent('updatecart', {
            'No. Of Products': priceDetails?.products?.length,
            'Total Amount': parseFloat(priceDetails?.priceToBePaid),
            'Product Details': priceDetails?.products,
            Source: 'website',
            'Page URL': 'cart page',
            'Product Image': productImage,
            url: window.location.href,
            domain: window.location.hostname,
          });
        }, 1500);
      } catch (error) {
        console.error('nitro error');
      }
    }
  }, []);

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
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
    }
  };

  const removeCartItem = async (product_id: number, product: any) => {
    clearInterval(timer);
    setShowUndo(true);
    setTimer(setInterval(() => setShowUndo(false), 8000));
    setRemovedItemTYpe('cart');

    const foundItem = isUserAuthorized
      ? productList.find((item: any) => item.productId == product_id)
      : productList.find((item: any) => item.product_id == product_id);

    setRemovedItem(foundItem);

    dispatch(removeItem(product_id));

    try {
      if (isUserAuthorized) {
        await dispatch(removeFromCart({ productId: product_id.toString() }));
        getPriceDetails();
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
    }

    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackEvent('Removed From Cart ', {
          'Product ID': product.product_id,
          'Product Name': product.name,
          Availability: 'In Stock',
          isBundle: false,
          isSample: false,
          Quantity: product.quantity,
          MRP: parseFloat(product.price),
          'List Discount':
            parseFloat(product.price) - parseFloat(product.special_price),
          'List Price': parseFloat(product.special_price),
          Currency: 'INR',
          Image: [product.image],
          Source: 'Website',
          'Page URL': 'cart page',
          time: istDate(),
        });
      } catch (error) {
        console.error('Web Engage cart error');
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
          'Product Id': product_id,
        });
      } catch (error) {
        console.error('nitro');
      }
    }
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
    if (pin && cityName) {
      setPincode(pin);
      setIsCheck(true);
      checkIsDeliveryAvailable(pin);
    }
    customer_id && dispatch(getCustomerAddressData({ customer_id }));
    return () => clearInterval(timer);
  }, []);

  const handleWishlist = async (product_id: number, product: any) => {
    if (getCookie('woodenstreetUserAuthToken')) {
      await dispatch(addWishlist({ productId: `${product_id}` }));
      setShowNotification({
        show: true,
        message: 'You’ve successfully modified your shopping cart.',
      });
      setTimeout(() => setShowNotification({ show: false, message: '' }), 3000);
      dispatch(removeItem(product_id));
      dispatch(removeFromCart({ productId: product_id.toString() })).then(
        () => isUserAuthorized && getPriceDetails()
      );
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        try {
          if (typeof window.webengage !== 'undefined' && window.webengage) {
            trackEvent('Save for Later', {
              'Product ID': product.product_id,
              'Product Name': product.name,
              Availability: product.qty === 0 ? 'Out of stock' : 'In Stock',
              isBundle: product.isBundle ?? false,
              Quantity: product.cartQuantity,
              Brand: product.brand ?? '',
              MRP: Number(product.price ?? 0),
              'List Discount': Number(product.discount ?? 0),
              'List Price': Number(product.special_price ?? ''),
              Currency: 'INR',

              'Page URL': window.location.href,
              timestamp: istDate(),
              Image: [product.imageArray ?? product.image],
            });
          }
        } catch (error) {
          console.error('Web Engage cart  error');
        }
      }
    } else dispatch(showLoginModal());
  };

  const removeFromWishlist = async (item: any) => {
    clearInterval(timer);
    setShowUndo(true);
    setTimer(setInterval(() => setShowUndo(false), 8000));
    setRemovedItem(item);
    setRemovedItemTYpe('wishlist');
    const post = { productId: `${item.product_id}` };
    await dispatch(removeWishlist(post));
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
    dispatch(addtoCart(post)).then(() => {
      isUserAuthorized && getPriceDetails();
    });
    await dispatch(removeWishlist({ productId: `${item.product_id}` }));
    setShowNotification({
      show: true,
      message: 'You’ve successfully modified your shopping cart.',
    });
    setInterval(() => setShowNotification({ show: false, message: '' }), 3000);

    if (typeof window.webengage !== 'undefined' && window.webengage) {
      try {
        trackEvent('Moved to cart from wishlist ', {
          flat_off: parseFloat(item.flat_off),
          image: [item.image],
          name: item.name,
          MRP: parseFloat(item.price),
          primary_category: item.primary_category,
          productType: item.productType,
          product_id: item.product_id,
          quantity: item.quantity,
          sku: item.sku,
          'List price': parseFloat(item.special_price),
          url: item.url,
        });
      } catch (error) {
        console.error('Web Engage cart  error');
      }
    }
  };
  const handleUndo = async () => {
    clearInterval(timer);
    setShowUndo(false);
    if (removedItemType === 'cart') {
      if (isUserAuthorized) {
        const post = {
          quantity: (
            removedItem.cartQuantity ||
            removedItem.quantity ||
            1
          ).toString(),
          productId: (
            removedItem.productId || removedItem.product_id
          ).toString(),
          comboId: '0',
        };

        try {
          await dispatch(addtoCart(post));
          await getPriceDetails();
          getPriceDetails();
        } catch (error) {
          console.error('Undo failed for logged-in user', error);
        }
      } else {
        const guestItem = {
          product_id: removedItem.product_id,
          quantity: removedItem.quantity || 1,
          url: removedItem.url,
          comboId: '0',
        };

        dispatch(addItem(guestItem));
      }
    } else if (removedItemType === 'wishlist') {
      dispatch(
        addWishlist({
          productId: `${removedItem.product_id || removedItem.productId}`,
        })
      );
    }

    setRemovedItem({});
    setRemovedItemTYpe('');
  };

  const handleWish = () => {
    setShowWishList(!showWishList);
  };

  const handleAddressModalClose = () => {
    setSelectAddressModal(false);
  };

  useEffect(() => {
    if (
      isUserAuthorized &&
      !pin &&
      myAddress?.length > 0 &&
      Object.keys(addressDetail || {}).length > 0
    ) {
      setPincode(addressDetail?.postcode);
      setIsCheck(true);
      checkIsDeliveryAvailable(addressDetail?.postcode);
    }
  }, [isUserAuthorized, pin, myAddress, addressDetail]);

  useEffect(() => {
    if (myAddress?.length > 0) {
      const initDetails = pin
        ? myAddress?.find((add: any) => add?.postcode == pin)
        : myAddress?.find((add: any) => add?.address_id == address_id) ||
          myAddress?.[0] ||
          {};
      setAddressDetail(initDetails);
    }
  }, [address_id, pin]);

  const checkPincode = async () => {
    if (pincode) {
      setIsCheck(true);
      setCheckPin(true);
      const res = await dispatch(getStoreLocation({ pin: pincode }));
      if (!res?.payload) {
        await dispatch(checkPin({ pincode })).then((res: any) => {
          if (res?.payload?.code === 200) {
            const row = res?.payload?.data?.rows;
            if (row?.city && row?.pincode) {
              setCookie('city', row.city);
              if (Number(row.pincode)) {
                setCookie('pincode', row.pincode);
                dispatch(setStorePincode(row.pincode));
              }
              row.state && setCookie('state', row.state);
            }
          }
        });
      }
      await checkIsDeliveryAvailable(pincode);
      setCheckPin(false);
    } else {
      setShowPinErr(true);
      setTimeout(() => {
        setShowPinErr(false);
      }, 5000);
    }
  };
  const freqB = priceDetails?.freqB;
  const perc = priceDetails?.percBought;
  return (
    <>
      <Analytics />

      {isShowPinErr && (
        <div className={styles['cart_error']}>
          <div className={styles['warning']}>Please Enter Correct Pincode</div>
        </div>
      )}
      <div className={styles['main']}>
        {isLoading && (
          <div
            className={`${styles['product-detail-card']}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              minHeight: '500px',
              gap: '10px',
              position: 'relative',
              padding: '20px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Skeleton
              height={80}
              width={600}
              count={1}
              style={{ width: '100%' }}
            />
            <Skeleton
              height={200}
              width={750}
              style={{ margin: '10px 0', width: '100%' }}
            />
            <Skeleton height={200} width={750} style={{ width: '100%' }} />
          </div>
        )}
        <div
          className={`${styles['product-detail-card']}`}
          style={{ display: isLoading ? 'none' : '' }}
        >
          <div className={styles['title']}>
            <div className={styles['heading']}>
              My Cart <span className={styles['cart-count']}>({totalQty})</span>
            </div>
            <div className={styles['deliver-center']}>
              {isUserAuthorized && myAddress?.length > 0 ? (
                <>
                  <p id="address">
                    <b>Deliver To : </b>
                    {Object.keys(addressDetail || {}).length > 0
                      ? formatAddress([
                          addressDetail?.address_1,
                          addressDetail?.address_2,
                          addressDetail?.address_3,
                          addressDetail?.pincodeDetails?.city,
                          addressDetail?.pincodeDetails?.state,
                          `Pin ${addressDetail?.postcode}`,
                        ])
                      : `${pincode} ${city && !isCheckPin ? ` : ${city} ` : ''}`}
                  </p>
                  <div
                    className={styles['search-by-pin']}
                    onClick={() => setSelectAddressModal(!selectAddressModal)}
                    style={{ cursor: 'pointer' }}
                  >
                    Change
                    <svg
                      width="12"
                      height="6"
                      viewBox="0 0 15 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <mask id="path-1-inside-1" fill="white">
                        <path d="M15 0L7.5 7.5L0 0"></path>
                      </mask>
                      <path d="M15 0L7.5 7.5L0 0" fill="#8b8b8b"></path>
                      <path
                        d="M7.5 7.5L6.79289 8.20711C7.18342 8.59763 7.81658 8.59763 8.20711 8.20711L7.5 7.5ZM14.2929 -0.707107L6.79289 6.79289L8.20711 8.20711L15.7071 0.707107L14.2929 -0.707107ZM8.20711 6.79289L0.707107 -0.707107L-0.707107 0.707107L6.79289 8.20711L8.20711 6.79289Z"
                        fill="#8b8b8b"
                        mask="url(#path-1-inside-1)"
                      ></path>
                    </svg>
                  </div>
                </>
              ) : (
                <>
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
                    {isCheck ? (
                      <input
                        type="text"
                        placeholder={`${pincode} ${city ? ` : ${city} ` : ''}`}
                        id="pincode"
                        value={`${pincode} ${city && !isCheckPin ? ` : ${city} ` : ''}`}
                        onChange={(e) => {
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          setPincode(numericValue);
                        }}
                        className={styles['pincode']}
                        maxLength={6}
                        pattern="[0-9]{6}"
                        disabled
                      />
                    ) : (
                      <input
                        type="text"
                        placeholder="Enter Pincode Here"
                        id="pincode"
                        value={pincode}
                        onChange={(e) => {
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          setPincode(numericValue);
                          resetCity();
                        }}
                        className={styles['pincode']}
                        maxLength={6}
                        pattern="[0-9]{6}"
                      />
                    )}
                    {!isCheck ? (
                      <button
                        type="button"
                        id="check-btn"
                        className={styles['check-btn']}
                        // disabled={!pincode}
                        onClick={checkPincode}
                      >
                        check
                      </button>
                    ) : (
                      <button
                        type="button"
                        id="check-btn"
                        className={styles['check-btn']}
                        onClick={() => {
                          setIsCheck(false);
                          setPincode('');
                          setOrderPlacementAvailable(true);
                        }}
                      >
                        change
                      </button>
                    )}
                    {!orderPlacementAvailable && isCheck && !isCheckPin && (
                      <p className={`${styles['error-block']}`}>
                        Delivery not available
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {showUndo && (
            <div className={styles['ws-cart-remove']}>
              <p>
                The item(s) {removedItem?.name} has been successfully{' '}
                <b>removed</b> from your{' '}
                {removedItemType == 'cart' ? 'cart' : 'save for later'}.
                <span
                  className={styles['undo-text']}
                  onClick={() => handleUndo()}
                >
                  UNDO
                </span>
              </p>
            </div>
          )}

          {showNotification.show && (
            <div className={styles['ws-cart-remove']}>
              <p>{showNotification.message}</p>
            </div>
          )}

          <div className={styles['shopping-info']}>
            {productDetails?.map(
              (item: any, key: number) =>
                item.productId && (
                  <div
                    className={styles['product-info']}
                    key={key}
                    data-productid={item.productId}
                  >
                    <div className={styles['product-image']}>
                      <Link href={item.url} aria-label="product-image">
                        <WsImage
                          src={`${item.image}`}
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
                        <p className="text-red-600">Out of Stock</p>
                      )}
                      <div className={styles['quantity-wrpr']}>
                        <QtyInc
                          min={1}
                          max={10}
                          defaultValue={item.cartQuantity ?? 1}
                          key={item.productId || item.product_id}
                          onQuantityChange={(quantity) => {
                            handleQuantityChange(item.productId, quantity);
                          }}
                        />
                      </div>
                      <div className={styles['price']}>
                        {item?.flat_off > 0 && (
                          <p className={styles['todaydeal']}>Today's Deal</p>
                        )}
                        <strong>
                          {formatCurrency(
                            (parseFloat(item.special_price) - item.flat_off ||
                              0) * item.cartQuantity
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
                                  (parseFloat(item.special_price) -
                                    item.flat_off || 0)) /
                                  parseFloat(item.price)) *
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
                              />
                              <p>Coupon Applied</p>
                              <span>
                                {`You've saved 
                            ${
                              couponDiscount &&
                              item.productId &&
                              couponDiscount[item.productId]
                                ? formatCurrency(couponDiscount[item.productId])
                                : formatCurrency(0)
                            } on this order!`}
                              </span>
                            </div>
                          </>
                        )}
                      </div>

                      <div className={styles['prod_remove']}>
                        <p
                          className={`${styles['wishlist-btn']} ${styles['cartbtn']}`}
                          title="Move to Wishlist"
                          onClick={() => handleWishlist(item.productId, item)}
                        >
                          <WsStaticImage
                            src={`/images/cart/wishlist.svg`}
                            alt="wishlist"
                            width={18}
                            height={18}
                            quality={75}
                          />
                          Save For Later
                        </p>
                        <p
                          className={`${styles['cartbtn']} ${styles['delete-btn']}`}
                          title="Remove"
                          onClick={() => removeCartItem(item.productId, item)}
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
                      </div>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>

        {freqB?.length > 0 && <FrequentlyBought data={freqB} perc={perc} />}
        {wishlist?.length > 0 && (
          <div className={` ${styles['wishlist-wrpr']}`}>
            <div className={`${styles['product-detail-card']}`}>
              <div
                className={`${styles['title']} ${showWishList ? styles['current'] : ''}`}
                onClick={handleWish}
              >
                <div className={styles['heading']}>
                  Save For Later
                  <span className={styles['cart-count']}>
                    ( {wishlist.length} )
                  </span>
                </div>
              </div>
              {showWishList && (
                <div className={styles['shopping-info']} id="wishlist-count">
                  {wishlist?.map((item: any, i: any) => (
                    <div className={styles['product-info']} key={'list' + i}>
                      <div className={styles['product-image']}>
                        <Link
                          href={'/product/' + item.url}
                          aria-label="product-image"
                        >
                          <WsImage
                            src={item?.image}
                            // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 750, 650)}`}
                            alt={item.alt}
                            width={150}
                            height={100}
                            quality={75}
                            // loading={'lazy'}
                            priority={false}
                            title={item.name}
                            key={item.product_id}
                          />
                        </Link>
                      </div>
                      <div className={styles['product-detail']}>
                        <Link
                          href={'/product/' + item.url}
                          title={item.name}
                          className={styles['product-name']}
                        >
                          {extractProductName(item.name)}
                          <p></p>
                        </Link>
                        <small> {extractProductType(item.name)}</small>
                        <div className={styles['price']}>
                          <strong>{formatCurrency(item.special_price)}</strong>
                          <del>{formatCurrency(item.price)}</del>
                          <p className={styles['new_price']}>
                            {perOff(item)}% OFF
                          </p>
                        </div>
                        <div className={styles['prod_remove']}>
                          <p
                            className={`${styles['wishlist-btn']} ${styles['cartbtn']}`}
                            title="Move to Wishlist"
                            onClick={() => handleAddToCartClick(item)}
                          >
                            <WsStaticImage
                              src={`/images/cart/cart.svg`}
                              alt="location"
                              width={18}
                              height={18}
                              quality={75}
                              // loading="lazy"
                            />
                            Move To Cart
                          </p>
                          <p
                            className={`${styles['cartbtn']} ${styles['delete-btn']}`}
                            title="Remove from wishlist"
                            onClick={() => removeFromWishlist(item)}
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
              )}
            </div>
          </div>
        )}
      </div>

      <WsModal
        isOpen={selectAddressModal}
        onClose={() => handleAddressModalClose()}
        mainClass={'save-address-modal'}
      >
        <SelectAddressModal
          isCheck={isCheck}
          pincode={pincode}
          city={city}
          setPincode={setPincode}
          setIsCheck={setIsCheck}
          checkIsDeliveryAvailable={checkIsDeliveryAvailable}
          addresses={myAddress}
          setAddressDetail={setAddressDetail}
          orderPlacementAvailable={orderPlacementAvailable}
          handleAddressModalClose={handleAddressModalClose}
          setOrderPlacementAvailable={setOrderPlacementAvailable}
        />
      </WsModal>
    </>
  );
};

export default Main;
