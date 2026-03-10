import { getCookie, setCookie } from 'cookies-next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Loading } from '@/components/category/category-products/ProductUIHelpers';
import WsStaticImage from '@/components/common/WsStaticImage';
import TopPicks from '@/components/top-picks';
import { AppDispatch, RootState } from '@/store';
import {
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
  getGuestDetails,
  setGuestDetails,
  setIsContinued,
} from '@/store/features/guestSlice';
import styles from './style.module.scss';
import SuggestProduct from "./suggest-product/SuggestProduct";
const Main = dynamic(() => import('./main'));
const Header = dynamic(() => import('./header'));
const Sidebar = dynamic(() => import('./sidebar'));
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));
interface Props {
  // Define the props for your component here
}

const breadcrumbs = [{ label: 'Wooden Street Checkout Cart', url: '/cart' }];
const CartBody: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const savedCity = getCookie('city');
  const pin = getCookie('pincode');
  const state = getCookie('state');
  const router = useRouter();
  // const [sendData, setPayload] = useState({});
  const dispatch = useDispatch<AppDispatch>();
  const priceDetails = useSelector(getAllProducts);

  const guestDetails = useSelector(getGuestDetails);
  const requestedSettings = useSelector(getRequestedSettings);
  const [orderPlacementAvailable, setOrderPlacementAvailable] = useState(true);
  const isUserAuthorized = getCookie('isUserAuthenticated');
  const { totals } = priceDetails;
  const { items } = useSelector((state: RootState) => state?.cart || {});
  const [city, setCity] = useState('');
  // const walletChecked = isUserAuthorized ? useSelector(getWalletChecked) : false;


  const [hasFetchedOnce, setHasFetchedOnce] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const walletCheckedValue = useSelector(getWalletChecked);
  const walletChecked = isUserAuthorized ? walletCheckedValue : false;

  const productList = isUserAuthorized ? priceDetails?.products || [] : items;

  const getPriceDetails = async (
    floor?: any,
    serviceLiftAvailable?: string
  ) => {
    if (!requestedSettings?.[0]?.value) return;


    const payload = {
      productId: productList.map((u: any) => (u.productId ?? u.product_id)).join(','),
      quantity: productList.map((u: any) => u.quantity).join(','),
      comboId: productList.map((u: any) => u.comboId ?? 0).join(','),
      couponName:
        sessionStorage.getItem('appliedCoupon') ||
        requestedSettings?.[0]?.value,
      coupon: 1,
      couponDiscountPercent: 20, // static for now
      floorCalculation: serviceLiftAvailable === 'not-available',
      floorCount: Number(floor),
      pincode: pin,
      walletChecked,
    };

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
  };

  useEffect(() => {
    if (Array.isArray(productList) && productList.length > 0 && !hasFetchedOnce) {
      setHasFetchedOnce(true);
      setIsInitialLoading(false);
    }
  }, [productList]);

  const resetCity = () => {
    setCity('');
  };

  const handleChildData = (data: any) => {
    dispatch(setWalletCheckUpdate(data));
  };


  useEffect(() => {
    dispatch(fetchRequestedSettings(['config_applycoupon']));
    if (savedCity) setCity(savedCity);
  }, []);
  useEffect(() => {
    !localStorage.getItem('cartLead') && totals?.length > 0 && addlead();
  }, [totals]);
  const addlead = async () => {
    try {
      const details: any = localStorage.getItem('customerDetails');
      if (details?.length > 0 && !localStorage.getItem('cartLeadTemp')) {
        localStorage.setItem('cartLeadTemp', '11');

        try {
          // Parse the details data
          const data = JSON.parse(details);
          const { customer_id, firstname, lastname, telephone, email } = data;

          // Get the total amount
          const amt =
            totals?.find((val: any) => val.code === 'total')?.value || 0;

          // Prepare the post object
          const post = {
            productId: productList?.map((u: any) => u.productId).join(','),
            quantity: productList?.map((u: any) => u.quantity).join(','),
            comboId: productList?.map((u: any) => u.comboId ?? 0).join(','),
            amountPaid: amt ?? 0,
            pincode: pin ?? '',
            email,
            telephone,
            customer_id,
            name: firstname + ' ' + (lastname ?? ''),
            city: city ?? '',
            state: state ?? '',
            productList,
          };

          // Dispatch the addCartLead action and wait for the result
          const res: any = await dispatch(addCartLead(post));

          // Check if the response is successful (code 200)
          if (res?.payload?.code === 200) {
            const leadId = res?.payload?.data?.data?.leadId;

            // If leadId exists, store it in localStorage
            if (leadId) {
              localStorage.setItem('cartLead', leadId);
            }
          } else {
            // Handle failure: You can log an error message if needed
            console.error(
              'Failed to add cart lead:',
              res?.payload?.message || 'Unknown error'
            );
          }

          if (res?.payload?.data?.data?.leadId) {
            setCookie('leadIdjour', res?.payload?.data?.data?.leadId, {
              maxAge: 1 * 24 * 60 * 60,
              path: '/',
            });
            setCookie('leadIdjourMob', post.telephone, {
              maxAge: 1 * 24 * 60 * 60,
              path: '/',
            });
          }
        } catch (error: any) {
          // Handle any unexpected errors
          console.error(
            'Error occurred while adding cart lead:',
            error?.message
          );
        } finally {
          // Clean up by removing 'cartLeadTemp' from localStorage
          localStorage.removeItem('cartLeadTemp');
        }
      }
    } catch (error) {
      console.error('addlead', error);
    }
  };



  useEffect(() => {
    if (!isUserAuthorized) {
      getPriceDetails();
    }
  }, [productList]);

  useEffect(() => {
    getPriceDetails();
  }, [requestedSettings, pin, walletChecked]);

  const checkIsDeliveryAvailable = async (
    pincode: string,
    success?: () => void,
    error?: () => void
  ) => {
    await dispatch(fetchStateAndCity(pincode)).then((res: any) => {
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
        setCity(res?.payload?.data?.result?.city ?? '');
        setOrderPlacementAvailable(true);
        success && success();
        // getPriceDetails();
      } else {
        dispatch(
          setGuestDetails({
            ...guestDetails,
            pincode: '',
            state: '',
            city: '',
          })
        );
        setCity('');
        setOrderPlacementAvailable(false);
      }
      error && error();
    });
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
        dispatch(getCustomerAddressData({ customer_id })).then((response) => {
          if (response?.payload?.code == 200) {
            const res = response?.payload?.data[0];
            let address =
              pin && savedCity
                ? res?.myAddress?.find((add: any) => add?.postcode == pin)
                : {};
            if (!address?.firstname) {
              address = res?.myAddress?.find(
                (add: { address_id: number }) =>
                  add?.address_id == res.address_id
              );
              if (!address?.firstname) address = res?.myAddress?.[0] || {};
            }
            // if (res?.myAddress?.length > 0 && pin == address?.postcode) {
            if (res?.myAddress?.length > 0 && address?.firstname) {
              const data = {
                firstname: firstname + ' ' + lastname,
                email: email,
                telephone: address.telephone,
                sameBillingAddress: true,
                serviceLiftAvailable: 'available',
                floor: 0,
                isBuyingForBusiness: false,
                deliveryName: address.firstname + ' ' + address.lastname,
                delivery_address_id: address.address_id,
                // pincode: pin,
                pincode: address?.postcode,
                society: address.address_1,
                area: address.address_2,
                landmark: address.address_3 || ' ',
                city: address.city, //city
                state: address.state ?? address?.pincodeDetails?.state ?? '', //state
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
      router.push('/guest');
    }
  };

  return (
    <div className={styles['cart-body']}>
      {isInitialLoading ? (
        <div className="container-1240">
          <div className={styles['loading-container']}>
            <Loading />
          </div>
        </div>
      ) : productList?.length > 0 ? (
        <>
          <Header />
          <div className={styles['cart-step']}>
            <div className="container-1240">
              <div className="cart_error">
              </div>
              <Main
                checkIsDeliveryAvailable={checkIsDeliveryAvailable}
                city={city}
                isUserAuthorized={isUserAuthorized}
                orderPlacementAvailable={orderPlacementAvailable}
                setOrderPlacementAvailable={setOrderPlacementAvailable}
                getPriceDetails={getPriceDetails}
                totals={totals}
                resetCity={resetCity}
                priceDetails={priceDetails}
              />
              <Sidebar
                priceDetails={priceDetails}
                requestedSettings={requestedSettings}
                orderPlacementAvailable={orderPlacementAvailable}
                handleOrderPlacement={handleOrderPlacement}
                sendWalletChecked={handleChildData}
                pin={pin}
                walletChecked={walletChecked}
                getPriceDetails={getPriceDetails}
              />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={`${styles['cart-empty-section']}`}>
            <BreadCrumbs addHome data={{ breadcrumbs }} />
            {/* <div className="container-1240"><section className={`${styles['breadcrumbs']}`}><ul className="clearfix">
                <li className={`${styles['show']}`}><Link href="/">Home</Link></li><li>Wooden Street Checkout Cart</li></ul></section></div> */}
            <section className={`${styles['error']} ${styles['cart-empty']}`}>
              <div className="container-1240">
                <div className={styles['cart-empty-content']}>
                  <div className={styles['cart-empty-img']}>
                    <WsStaticImage
                      src={'/images/cart/empty-cart.svg'}
                      height={120}
                      width={180}
                      // loading="lazy"
                      quality={75}
                      alt="empty cart"
                      title="empty cart"
                      className='mx-auto'
                    />
                  </div>
                  <h3>Your shopping cart is empty!</h3>
                  <Link href="/" className={styles['commen_btn']}>
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </section>
            <SuggestProduct />
            <TopPicks />
          </div>
        </>
      )}
    </div>
  );
};

export default CartBody;
