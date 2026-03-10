'use client';
import { Sheet, SheetContent, SheetDescription } from '@/components/ui/sheet';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import { getCookie, setCookie } from 'cookies-next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SuggestProduct from '@/components/cart/cart-body/suggest-product/SuggestProduct';
import { Loading } from '@/components/category/category-products/ProductUIHelpers';
import PopularCategory from '@/components/category/mobile/popular-category';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import {
  checkPin,
  fetchAllProducts,
  fetchRequestedSettings,
  fetchStateAndCity,
  getAllProducts,
  getRequestedSettings,
  getWalletChecked,
  setWalletCheckUpdate,
} from '@/store/features/commonSlice';
import { addCartLead } from '@/store/features/crmSlice';
import { getCustomerAddressData } from '@/store/features/customerAddressSlice';
import {
  getCustomerAddress,
  getCustomerDetail,
} from '@/store/features/customerSlice';
import {
  getGuestDetails,
  setGuestDetails,
  setIsContinued,
} from '@/store/features/guestSlice';
import {
  getStoreLocation,
  setStorePincode,
} from '@/store/features/storeLocationSlice';
import formatCurrency, { calculateEmi, formatAddress } from '@/utils/common';
import { trackEvent } from '@/utils/webEngage';
import Coupon from '../../cart-body/coupon/coupon';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
// const EmiCalculatorMobile = dynamic(
//   () => import('@/components/product-detail/mobile/main/emi-calculator')
// );
import CartEmiModalContainer from '@/components/modal/CartEmiModalContainer';
import { trackNitroEvent } from '@/utils/nitro';
const PlaceOrderModal = dynamic(
  () => import('@/components/guest-checkout/guest-body/place-order-mobile')
);
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const SelectAddressModal = dynamic(() => import('./select-address-modal'));
const Sidebar = dynamic(() => import('../../mobile/cart-body/sidebar'));
const Main = dynamic(() => import('../../mobile/cart-body/main'));
const Header = dynamic(() => import('../../mobile/cart-body/header'));
interface Props {
  // Define the props for your component here
}
const breadcrumbs = [{ label: 'Wooden Street Checkout Cart', url: '/cart' }];

const CartBodyMobile: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const router = useRouter();
  const pin = getCookie('pincode');
  const state = getCookie('state');
  const savedCity = getCookie('city');
  const [city, setCity] = useState('');
  const [open, setOpen] = useState(false);
  const [pincode, setPincode] = useState('');
  // const [sendData, setPayload] = useState({});
  const dispatch = useDispatch<AppDispatch>();
  const [isCheck, setIsCheck] = useState(false);
  const [emiModal, setEmiModal] = useState(false);
  const priceDetails = useSelector(getAllProducts);
  const guestDetails = useSelector(getGuestDetails);
  const [isCheckPin, setCheckPin] = useState(true);
  const [isShowPinErr, setShowPinErr] = useState(false);
  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  const requestedSettings = useSelector(getRequestedSettings);
  const { items } = useSelector((state: RootState) => state?.cart);
  const [selectAddressModal, setSelectAddressModal] = useState(false);
  const [orderPlacementAvailable, setOrderPlacementAvailable] = useState(true);
  const { myAddress, address_id } = useSelector(getCustomerAddress)?.[0] || {};
  const [showNotification, setShowNotification] = useState({
    show: false,
    message: '',
  });

  const details: any = localStorage?.getItem('customerDetails');
  const { customer_id = '' } = details?.length > 0 ? JSON.parse(details) : {};
  const [addressDetail, setAddressDetail] = useState<any>({});
  const { totals, products } = priceDetails;
  const walletCheckedValue = useSelector(getWalletChecked);
  const walletChecked = isUserAuthorized ? walletCheckedValue : false;
  const checkPinLoading = useRef(false);
  const hasFiredRef = useRef(false);
  const [isQuantityAvailable, setIsQuantityAvailable] = useState(false);
  const productList = isUserAuthorized ? priceDetails?.products || [] : items;

  useEffect(() => {
    const isProductQuantityAvailable = products?.every((pr: any) => pr.qty > 0);
    setIsQuantityAvailable(isProductQuantityAvailable);
  }, [priceDetails]);

  const getPriceDetails = async (
    floor?: any,
    serviceLiftAvailable?: string
  ) => {
    if (requestedSettings?.[0]?.value) {
      const payload = {
        productId: productList
          .map((u: any) => u.productId ?? u.product_id)
          .join(','),
        quantity: productList.map((u: any) => u.quantity).join(','),
        comboId: productList.map((u: any) => u.comboId ?? 0).join(','),
        couponName: sessionStorage.getItem('appliedCoupon')
          ? sessionStorage.getItem('appliedCoupon')
          : requestedSettings?.[0]?.value,
        coupon: 1,
        couponDiscountPercent: 20, //static for now
        floorCalculation: serviceLiftAvailable == 'not-available',
        floorCount: Number(floor),
        pincode: pincode ? pincode : pin,
        walletChecked: walletChecked,
      };
      // if (JSON.stringify(sendData) !== JSON.stringify(payload)) {
      // setPayload(payload);
      try {
        await dispatch(fetchAllProducts(payload));
        if (!hasFetchedOnce) {
          setHasFetchedOnce(true);
          setIsInitialLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch price details:', error);
        setIsInitialLoading(false);
      } finally {
        setIsInitialLoading(false);
      }
      await dispatch(getCustomerDetail());
    }
  };

  useEffect(() => {
    if (savedCity) setCity(savedCity);
    if (pin) {
      setPincode(pin);
      setIsCheck(true);
      checkIsDeliveryAvailable(pin);
    }
    customer_id && dispatch(getCustomerAddressData({ customer_id }));
    dispatch(fetchRequestedSettings(['config_applycoupon']));
  }, [pin]);

  // useEffect(() => {
  //   getPriceDetails();
  // }, [requestedSettings, items, pincode, walletChecked, pin]);

  useEffect(() => {
    if (!isUserAuthorized) {
      getPriceDetails();
    }
  }, [productList]);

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
    return () => clearTimeout(timeout); // Clear timeout on unmount or re-run
  }, [priceDetails]);

  useEffect(() => {
    getPriceDetails();
  }, [requestedSettings, pin, walletChecked]);
  const imageBaseUrl = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  useEffect(() => {
    !localStorage.getItem('cartLead') && totals?.length > 0 && addlead();
  }, [totals]);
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

  const addlead = async () => {
    try {
      const details: any = localStorage.getItem('customerDetails');
      if (details?.length > 0 && !localStorage.getItem('cartLeadTemp')) {
        localStorage.setItem('cartLeadTemp', '11');

        try {
          // Parse the details
          const data = JSON.parse(details);
          const { customer_id, firstname, lastname, telephone, email } = data;

          // Get the total amount
          const amt =
            totals?.find((val: any) => val.code === 'total')?.value || 0;

          // Prepare the post object
          const post: any = {
            productId: productList?.map((u: any) => u.product_id).join(','),
            quantity: productList?.map((u: any) => u.quantity).join(','),
            comboId: productList?.map((u: any) => u.comboId ?? 0).join(','),
            amountPaid: amt ?? 0,
            email,
            telephone,
            customer_id,
            name: `${firstname} ${lastname ?? ''}`,
            pincode: pin ?? '',
            city: city ?? '',
            state: state ?? '',
            productList,
          };

          // Dispatch the addCartLead action and wait for the response
          const res: any = await dispatch(addCartLead(post));

          // Check if the response is successful (code 200)
          if (res?.payload?.code === 200) {
            const leadId = res?.payload?.data?.data?.leadId;
            if (leadId) {
              localStorage.setItem('cartLead', leadId);
            }
            if (leadId) {
              setCookie('leadIdjour', leadId, {
                maxAge: 1 * 24 * 60 * 60,
                path: '/',
              });
              setCookie('leadIdjourMob', post.telephone, {
                maxAge: 1 * 24 * 60 * 60,
                path: '/',
              });
            }
          } else {
            // Handle failure (optional: log or show feedback)
            console.error(
              'Failed to add cart lead:',
              res?.payload?.message || 'Unknown error'
            );
          }
        } catch (error: any) {
          // Handle unexpected errors
          console.error(
            'Error occurred while adding cart lead:',
            error?.message
          );
        } finally {
          // Ensure cleanup: remove 'cartLeadTemp' from localStorage
          localStorage.removeItem('cartLeadTemp');
        }
      }
    } catch (error) {
      console.error('addlead', error);
    }
  };

  const checkIsDeliveryAvailable = async (
    pincode: string,
    success?: () => void,
    error?: () => void
  ) => {
    setCity('');
    await dispatch(fetchStateAndCity(pincode))
      .then((res: any) => {
        if (res.payload?.code == 200) {
          // const pincodeState = res.payload.data.result.state;
          // const pincodeCity = res.payload.data.result.city;
          dispatch(
            setGuestDetails({
              ...guestDetails,
              // pincode: pincode,
              // state: pincodeState,
              // city: pincodeCity,
            })
          );
          setCity(res.payload.data.result.city);
          setOrderPlacementAvailable(true);
          success && success();
        } else {
          dispatch(
            setGuestDetails({
              ...guestDetails,
              pincode: '',
              state: '',
              city: '',
            })
          );
          setOrderPlacementAvailable(false);
          error && error();
        }
      })
      .catch((error: any) => console.error('fetchStateAndCity:', error));
    setCheckPin(false);
  };

  const checkPincode = async () => {
    checkPinLoading.current = false;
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
      checkPinLoading.current = false;
    } else {
      setShowPinErr(true);
      setTimeout(() => {
        setShowPinErr(false);
      }, 5000);
      checkPinLoading.current = false;
    }
  };

  const handleEmiModal = () => {
    setEmiModal(true);
  };

  const handleWalletCheck = () => {
    dispatch(setWalletCheckUpdate());
  };

  const handleUserDetails = (data: any, page: string) => {
    dispatch(setGuestDetails({ ...data, ...guestDetails }));
    dispatch(setIsContinued(true));
    router.push(page);
  };

  const handleOrderPlacement = (e: Event) => {
    e.preventDefault();
    if (isUserAuthorized) {
      const details: any = localStorage.getItem('customerDetails');
      if (details?.length > 0) {
        const data = JSON.parse(details);
        const { customer_id, firstname, lastname, telephone, email } = data;
        dispatch(getCustomerAddressData({ customer_id })).then((res) => {
          if (res?.payload?.code == 200) {
            const response = res?.payload?.data[0];
            let address = pin
              ? response.myAddress?.find((add: any) => add?.postcode == pin)
              : // response.myAddress?.find(
                //     (add: any) => add?.address_id == response.address_id
                //   ) ||
                //   response.myAddress?.[0] ||
                {};

            if (!address?.firstname) {
              address = response?.myAddress?.find(
                (add: { address_id: number }) =>
                  add?.address_id == response.address_id
              );
              if (!address?.firstname) address = response?.myAddress?.[0] || {};
            }

            // if (response.myAddress.length > 0 && pin == address?.postcode) {
            if (response.myAddress.length > 0) {
              const data = {
                firstname: firstname + ' ' + lastname,
                email: email,
                telephone: address?.telephone,
                sameBillingAddress: true,
                serviceLiftAvailable: 'available',
                floor: 1,
                isBuyingForBusiness: false,
                deliveryName: address?.firstname + ' ' + address?.lastname,
                delivery_address_id: address?.address_id,
                // pincode: pin,
                pincode: address?.postcode,
                society: address?.address_1,
                area: address?.address_2,
                landmark: address?.address_3 || ' ',
                city: address.city,
                state: address.state ?? address?.pincodeDetails?.state ?? '',
              };
              handleUserDetails(data, '/payment');
            } else {
              handleUserDetails(
                {
                  email: email,
                  telephone: telephone,
                  firstname: firstname + ' ' + lastname,
                  pincode: pin || '',
                  city: city || '',
                  state: state || '',
                },
                '/guest'
              );
            }
          } else {
            handleUserDetails(
              {
                email: email,
                telephone: telephone,
                firstname: firstname + ' ' + lastname,
                pincode: pin || '',
                city: city || '',
                state: state || '',
              },
              '/guest'
            );
          }
        });
      }
    } else {
      setOpen(true);
    }
  };

  const handleAddressModalClose = () => {
    setSelectAddressModal(false);
  };
  useEffect(() => {
    if (
      Array.isArray(productList) &&
      productList.length > 0 &&
      !hasFetchedOnce
    ) {
      setHasFetchedOnce(true);
      setIsInitialLoading(false);
    }
  }, [productList]);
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

  return (
    <>
      <div className={styles['cart-body']}>
        {isInitialLoading ? (
          <div className="container-1240">
            <div className={styles['loading-container']}>
              <Loading />
            </div>
          </div>
        ) : productList.length > 0 ? (
          <>
            <Header />
            <div className={styles['cart-step']}>
              <div className="container-1200 px-sm-0">
                <div className="cart_error">
                  {showNotification.show && (
                    <div className={styles['cart-update-success']}>
                      <p>{showNotification.message}</p>
                    </div>
                  )}
                </div>
                {isUserAuthorized && myAddress?.length > 0 ? (
                  <div className={styles['delivery-box']}>
                    <div className={styles['delivery-cntent']}>
                      <div className={styles['delivery-left']}>
                        <p>
                          <strong>Deliver To:</strong>{' '}
                          {`${addressDetail?.firstname ?? ''} ${addressDetail?.lastname ?? ''}`}
                        </p>
                        <small>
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
                        </small>
                      </div>

                      <button
                        type="button"
                        id="check-btn"
                        className={styles['check-btn-deliver']}
                        onClick={() =>
                          setSelectAddressModal(!selectAddressModal)
                        }
                      >
                        change
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className={styles['delivery-box']}
                    style={{ display: 'block' }}
                  >
                    <p>Enter Your Pincode For Delivery Details</p>
                    {isShowPinErr && (
                      <div className={styles['cart_error']}>
                        <div className={styles['warning']}>
                          Please Enter Pincode
                        </div>
                      </div>
                    )}
                    <div
                      className={styles['search-by-pin']}
                      style={{ margin: 0, marginTop: '6px' }}
                    >
                      <label></label>
                      {isCheck ? (
                        <input
                          type="text"
                          id="pincode"
                          placeholder={`${pincode} ${!checkPinLoading.current && city ? ` : ${city} ` : ''}`}
                          value={`${pincode} ${city && !isCheckPin ? ` : ${city} ` : ''}`}
                          onChange={(e) => setPincode(e.target.value)}
                          className={styles['pincode']}
                          maxLength={6}
                          pattern="[0-9]{6}"
                          // disabled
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
                            (setIsCheck(false),
                              setPincode(''),
                              setOrderPlacementAvailable(true));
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
                  </div>
                )}

                <Coupon
                  totals={totals}
                  getPriceDetails={getPriceDetails}
                  priceDetails={priceDetails}
                />

                {(priceDetails?.addWallet > 0 ||
                  priceDetails?.walletUsageFromCashback > 0 ||
                  priceDetails?.wallet > 0) && (
                  <>
                    <div className="pay-balance bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] mb-4 p-4 flex items-start justify-between relative">
                      {/* Left: Checkbox */}
                      <div className="balance-left flex items-center">
                        <div className="check-field check-field-left">
                          <input
                            type="checkbox"
                            className="combo_checkbox"
                            id="checkbox"
                            name="combo_checkbox"
                            checked={walletChecked}
                            onChange={() => handleWalletCheck()}
                          />
                          <span className="checkbox"></span>
                        </div>
                      </div>

                      {/* Right: Wallet info */}
                      <div className="balance-right flex-1 pl-4">
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-800 leading-5 font-normal tracking-[0.5px]">
                            Pay Using Wallet{' '}
                            <span className="text-[#e27a34]">
                              {formatCurrency(priceDetails?.wallet)}
                            </span>
                          </div>

                          {/* Icon with tooltip */}
                          <span className="relative group ml-2 cursor-pointer">
                            <WsStaticImage
                              src={'/images/Info-balance-img.svg'}
                              alt="coupon"
                              width={20}
                              height={20}
                              quality={75}
                            />
                            {/* Tooltip */}
                            <div
                              className="absolute right-0 top-6 w-64 bg-black text-white p-3 rounded-lg 
             opacity-0 group-hover:opacity-100 transition-opacity duration-200 
             z-10 text-sm shadow-lg pointer-events-none group-hover:pointer-events-auto"
                            >
                              <p>
                                <span className="font-semibold">
                                  Wallet Balance:
                                </span>{' '}
                                <span className="font-medium">
                                  {formatCurrency(priceDetails?.walletUsable)}
                                </span>
                                <br />
                                <span className="font-semibold">
                                  Cashback Amount:
                                </span>{' '}
                                <span className="font-medium">
                                  {formatCurrency(priceDetails?.cashbackamount)}
                                </span>
                              </p>
                              <p className="mt-2 text-gray-300 text-xs leading-snug">
                                Refund wallet balance is fully usable. Cashback
                                usage depends on our policy.{' '}
                                <a
                                  href="/wallet-and-cashback-policy"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-400 underline hover:text-blue-300"
                                >
                                  View Policy
                                </a>
                              </p>
                            </div>
                          </span>
                        </div>

                        {/* Max usable wallet info */}
                        <div className="text-xs text-gray-600 mt-1">
                          You can use up to{' '}
                          <strong className="text-green-600">
                            {formatCurrency(priceDetails?.maxWalletUsable)}
                          </strong>{' '}
                          on this order
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {priceDetails.priceToBePaid > 15000 && (
                  <a className={styles['no-costlink']}>
                    <span className={styles['no-costlink-img']}>
                      <WsStaticImage
                        src={'/images/cart/emi-icon.svg'}
                        alt="coupon"
                        width={20}
                        height={20}
                        quality={75}
                        // loading="lazy"
                      />
                    </span>
                    EMI starting
                    <span className={styles['emi_value']}>
                      {formatCurrency(calculateEmi(priceDetails.priceToBePaid))}
                    </span>
                    /month
                    <span
                      className={styles['emi-info']}
                      onClick={handleEmiModal}
                    >
                      <WsStaticImage
                        src={'/images/cart/Info.svg'}
                        alt="coupon"
                        width={20}
                        height={20}
                        quality={75}
                        // loading="lazy"
                      />
                    </span>
                  </a>
                )}

                <Main
                  setShowNotification={setShowNotification}
                  isUserAuthorized={isUserAuthorized}
                  getPriceDetails={getPriceDetails}
                  totals={totals}
                  // key={Date.now()}
                />
                <Sidebar
                  priceDetails={priceDetails}
                  requestedSettings={requestedSettings}
                  orderPlacementAvailable={orderPlacementAvailable}
                  handleOrderPlacement={handleOrderPlacement}
                  pin={pin}
                  isQuantityAvailable={isQuantityAvailable}
                  walletChecked={walletChecked}
                />

                <div className={styles['payment-return']}>
                  <span className={styles['p-return-img']}>
                    <WsStaticImage
                      src={'/images/pay-return.svg'}
                      alt={'Safe Payment'}
                      width={45}
                      height={45}
                      quality={75}
                    />
                  </span>
                  <p>
                    {!isQuantityAvailable
                      ? 'Please remove out-of-stock items to place your order'
                      : 'Safe and secure payments. Easy return. 100% Authentic products'}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={`${styles['cart-empty-section']}`}>
              <Breadcrumbs addHome data={{ breadcrumbs }} />
              {/* <div className="container-1240 "><section className={`${styles['breadcrumbs']}`}><ul className="clearfix"><li>
                <Link href="/">Home</Link></li><li>Wooden Street Checkout Cart</li></ul></section></div> */}
              <section className={`${styles['error']} ${styles['cart-empty']}`}>
                <div className={`${styles['cart-empty-content']}`}>
                  <div className={`${styles['cart-empty-img']} text-center`}>
                    <WsStaticImage
                      src={'/images/cart/empty-cart.svg'}
                      height={120}
                      width={180}
                      // loading="lazy"
                      quality={75}
                      alt="empty cart"
                      title="empty cart"
                      className="mx-auto"
                    />
                  </div>
                  <h3>Your shopping cart is empty!</h3>
                  <Link href="/" className={styles['commen_btn']}>
                    Continue Shopping{' '}
                  </Link>
                </div>
              </section>
              <SuggestProduct />
              <PopularCategory />
            </div>
          </>
        )}
      </div>
      <CartEmiModalContainer
        price={priceDetails?.priceToBePaid || 0}
        isOpen={emiModal}
        setIsOpen={setEmiModal}
      />

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="p-0">
          <SheetDescription className="p-4">
            <p className="text-base leading-5 text-secondarytext font-normal font-pangramregular pb-4">
              Proceed to Checkout for Exclusive Benefits{' '}
            </p>
            {
              <PlaceOrderModal
                totals={totals}
                items={items}
                pincode={pin ?? ''}
                city={city ?? ''}
                state={state ?? ''}
              />
            }
          </SheetDescription>
        </SheetContent>
      </Sheet>

      {/* <WsModalCart
        isOpen={open}
        onClose={() => setOpen(false)}
        position="bottom"
        header={'Proceed to Checkout for Exclusive Benefits'}
      >
        <PlaceOrderModal
          totals={totals}
          items={productList}
          pincode={pin ?? ''}
          city={city ?? ''}
          state={state ?? ''}
        />
      </WsModalCart> */}
      <WsSidebar
        isOpen={selectAddressModal}
        onClose={() => handleAddressModalClose()}
        mainSideBarClass={'saved-address-sidebar'}
        title={'Select Delivery Address'}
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
          handleAddressModalClose={handleAddressModalClose}
          orderPlacementAvailable={orderPlacementAvailable}
          setOrderPlacementAvailable={setOrderPlacementAvailable}
        />
      </WsSidebar>
    </>
  );
};

export default CartBodyMobile;
