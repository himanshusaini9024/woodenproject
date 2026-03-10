import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import {
  checkPin,
  fetchAllProducts,
  fetchStateAndCity,
  getAllProducts,
  getRequestedSettings,
  getWalletChecked,
  setWalletCheckUpdate
} from '@/store/features/commonSlice';
import {
  addCartLead,
  customerJourenyDetails,
  setLeadsDetails,
} from '@/store/features/crmSlice';
import { addCustomerAddress } from '@/store/features/customerAddressSlice';
import {
  getGuestDetails,
  getIsContinued,
  setGuestDetails,
  setIsContinued,
} from '@/store/features/guestSlice';
import {
  getStoreLocation,
  setStorePincode,
} from '@/store/features/storeLocationSlice';
import { email, gstNumberRegex, phoneRegex } from '@/utils/commonValidations';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import { getCookie, setCookie } from 'cookies-next';
import { Form, Formik, FormikProps } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup';
import styles from './style.module.scss';
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const BuyingForBusinessMobile = dynamic(
  import('./buying-for-business-mobile'),
  { ssr: false }
);
const Header = dynamic(import('./header'), { ssr: false });
const Sidebar = dynamic(import('./sidebar'), { ssr: false });
const WsSidebar = dynamic(import('@/components/common/WsSidebar'), {
  ssr: false,
});
const LoginOrRegister = dynamic(import('./login-or-register'), { ssr: false });
const DeliveryBillingAddress = dynamic(import('./delivery-billing-address'), {
  ssr: false,
});

const BuyingForBusiness = dynamic(import('@/components/payment/payment-body/buying-for-business/buying-for-business'), {
  ssr: false,
});

interface Props {
  // Define the props for your component here
}
const breadcrumbs = [{ label: 'Wooden Street Checkout Cart', url: '/cart' }];

const GuestBody: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const pin = getCookie('pincode');
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state?.cart);
  const requestedSettings = useSelector(getRequestedSettings);
  const priceDetails = useSelector(getAllProducts);
  const [businessModal, setBusinessModal] = useState(false);
  const [businessModalSubmit, setBusinessModalSubmit] = useState(false);
  const guestDetails = useSelector(getGuestDetails);
  const isContinued = useSelector(getIsContinued);
  const isUserAuthorized = getCookie('isUserAuthenticated');
  const ref: any = useRef(null);
  const details: any = localStorage.getItem('customerDetails');
  const { customer_id = '' } = details?.length > 0 ? JSON.parse(details) : {};
  const [sendData, setPayload] = useState({});
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [appliedCoupondiscount, setAppliedCouponDiscount] = useState()
  const walletChecked = useSelector(getWalletChecked);


  useEffect(() => {
    if (!sessionStorage.getItem('appliedCoupon')) {
      sessionStorage.setItem('appliedCoupon', requestedSettings?.[0]?.value);
      sessionStorage.setItem('appliedCoupondiscount', '20');
    }
    const cpDiscount = sessionStorage.getItem('appliedCoupondiscount') ? sessionStorage.getItem('appliedCoupondiscount') : 20;

    const cpName = sessionStorage.getItem('appliedCoupon') ? sessionStorage.getItem('appliedCoupon') : requestedSettings?.[0]?.value
    if (cpName) {
      setAppliedCoupon(cpName)
    }
    if (cpDiscount) {
      setAppliedCouponDiscount(cpDiscount)
    }
  }, [])

  useEffect(() => {
    if (appliedCoupon !== null && appliedCoupondiscount !== undefined) {
      getPriceDetails(
        ref.current?.values?.floor,
        ref.current?.values?.serviceLiftAvailable,
        ref.current?.values?.pincode
      );
    }
  }, [walletChecked]);
  useEffect(() => {
    if (appliedCoupon !== null && appliedCoupondiscount !== undefined) {
      // Call your getPriceDetails here, pass necessary params
      getPriceDetails(
        ref.current?.values?.floor,
        ref.current?.values?.serviceLiftAvailable,
        ref.current?.values?.pincode
      );
    }
  }, [appliedCoupon, appliedCoupondiscount]);
  const validatePincode = async (pincode: number, dispatch: AppDispatch): Promise<boolean> => {
    const res: any = await dispatch(fetchStateAndCity(pincode));
    return res?.payload?.code == 200;
  };


  const validationSchema = () => {
    const nonAuthValidation = !isUserAuthorized && {
      firstname: yup.string().trim().required('Name is required'),
      // .matches(/^[a-zA-Z. ]+$/, 'Please provide valid name'), // .matches(fullNameRegex, 'Please Provide Full Name.'),
      telephone: yup
        .string()
        .trim()
        .required('Phone number is required')
        .matches(phoneRegex, 'Phone number is not valid')
        .test(
          'len',
          'Phone Number Must be exactly 10 characters',
          (val: any) => {
            return val?.length === 10;
          }
        )
        // .test(
        //   'telephone',
        //   'User Already Exists',
        //   (telephone) =>
        //     !telephone ||
        //     dispatch(isUserAlreadyPresent(telephone)).then((response: any) => {
        //       return (
        //         response.payload?.code == 200 &&
        //         Object.keys(response.payload?.data?.user).length == 0
        //       );
        //     })
        // )
        .nullable(),
    };

    const formModelSchema = yup.object({
      ...nonAuthValidation,
      email: yup
        .string()
        .trim()
        .matches(email, 'Invalid email')
        .required('Email is a required field'),
      deliveryName: yup
        .string()
        .trim()
        .required('Full Name is a required field')
        .matches(/^[a-zA-Z. ]+$/, 'Please Provide Full Name.'),
      pincode: yup
        .number()
        .nullable()
        .typeError('Please enter valid zip code.')
        .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
          return `${val}`.length === 6;
        })
        .test('valid-pincode', 'Invalid Pincode', function (val) {
          const { path, createError } = this;
          return validatePincode(val, dispatch).then((isValid) => {
            if (!isValid) {
              return createError({ path, message: 'Invalid Pincode' });
            }
            return true;
          });
        }),

      // .test('pincode','Please enter valid pincode',(pincode) =>!pincode ||dispatch(fetchStateAndCity(pincode)).then((response: any) => response.payload?.code == 200),
      society: yup.string().required().label('Society'),
      area: yup.string().required().label('Area'),
      // landmark: yup.string().required().label('Landmark'),
      telephone: yup.string().required('Phone number is required').label('telephone').matches(phoneRegex, 'Phone number is not valid'),
      billingName: yup
        .string()
        .trim()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup.string().trim().required('Name is required');
            // .matches(/^[a-zA-Z. ]+$/, 'Please Provide Full Name.');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      billingTelephone: yup
        .string()
        .trim()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup
              .string()
              .trim()
              .required('Phone number is required')
              .matches(phoneRegex, 'Phone number is not valid')
              .test(
                'len',
                'Phone Number Must be exactly 10 characters',
                (val: any) => {
                  return val?.length === 10;
                }
              )
              .nullable();
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      billingPincode: yup
        .number()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup
              .number()
              .nullable()
              .typeError('Please enter valid zip code.')
              .test(
                'len',
                'Zip Code Must be exactly 6 characters',
                (val: any) => {
                  return `${val}`.length == 6;
                }
              )
              .label('Zip Code');
            // .test('billingPincode','Please enter valid pincode',(pincode) =>!pincode ||dispatch(fetchStateAndCity(pincode)).then((response: any) => response.payload?.code == 200)
          } else {
            return yup.number().test(function () {
              return true;
            });
          }
        }),
      billingSociety: yup
        .string()
        .trim()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup.string().trim().required().label('Society');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      billingArea: yup
        .string()
        .trim()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup.string().trim().required().label('Area');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      // billingLandmark: yup
      //   .string()
      //   .trim()
      //   .when('sameBillingAddress', (sameBillingAddress) => {
      //     if (!sameBillingAddress[0]) {
      //       return yup.string().trim().required().label('Landmark');
      //     } else {
      //       return yup.string().test(function () {
      //         return true;
      //       });
      //     }
      //   }),
      password: yup.string().when('createAccount', (createAccount) => {
        if (createAccount[0]) {
          return yup
            .string()
            .trim()
            .required('Password is required')
            .min(6, 'Password length must be 6 character');
        } else {
          return yup.string().test(function () {
            return true;
          });
        }
      }),
      confirmPassword: yup.string().when('createAccount', (createAccount) => {
        if (createAccount[0]) {
          return yup
            .string()
            .trim()
            .required('This field is required')
            .oneOf([yup.ref('password')], 'Passwords does not match.');
        } else {
          return yup.string().test(function () {
            return true;
          });
        }
      }),
      GSTNumber: yup
        .string()
        .when('isBuyingForBusiness', (isBuyingForBusiness) => {
          if (isBuyingForBusiness[0]) {
            return yup
              .string()
              .trim()
              .required('This field is required')
              .matches(gstNumberRegex, 'Please Provide Valid GST Number');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      companyAddress: yup
        .string()
        .when('isBuyingForBusiness', (isBuyingForBusiness) => {
          if (isBuyingForBusiness[0]) {
            return yup.string().trim().required().label('Company Address');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
      companyName: yup
        .string()
        .when('isBuyingForBusiness', (isBuyingForBusiness) => {
          if (isBuyingForBusiness[0]) {
            return yup.string().required().label('Company Name');
          } else {
            return yup.string().test(function () {
              return true;
            });
          }
        }),
    });

    return formModelSchema;
  };
  interface FormValues {
    firstname: string;
    telephone: number;
    email: string;
    sameBillingAddress: boolean;
    serviceLiftAvailable: string;
    isBuyingForBusiness: boolean;
    createAccount: boolean;
    password: string;
    confirmPassword: string;
    companyName: string; //when isBuyingForBusiness
    companyAddress: string;
    GSTNumber: string;
    isGuest: number;
    deliveryName: string;
    isAlternateTelephone: any;
    alternateTelephone: string;
    pincode: number;
    society: string;
    area: string;
    landmark: string;
    city: string;
    state: string;
    billingName: string;
    billingTelephone: number;
    billingPincode: number;
    billingSociety: string;
    billingArea: string;
    billingLandmark: string;
    billingCity: string;
    billingState: string;
    floor: any;
    gst_sez: any;
  }

  const handleContinue = () => {
    dispatch(setIsContinued(true));
    const { firstname, telephone, pincode, state, city } = ref.current.values;
    ref.current.handleChange('deliveryName')(firstname);
    if (!localStorage.getItem('cartLead')) {
      const formData = {
        city,
        state,
        pincode,
        telephone,
        name: firstname,
      };
      addlead(formData);
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackWebengageUser({
          id: formData?.telephone,
          firstname: formData?.name,
          phone: formData?.telephone,
        });
      }
    }

  };

  const getCityAndState = async (pincode: any, type: string) => {
    await dispatch(fetchStateAndCity(pincode)).then(async (res: any) => {
      if (res.payload?.code == 200) {
        const store = await dispatch(getStoreLocation({ pin: pincode }));
        if (!store?.payload) {
          await dispatch(checkPin({ pincode })).then((rows: any) => {
            if (rows?.payload?.code === 200) {
              const row = rows?.payload?.data?.rows;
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
        if (type == 'delivery') {
          getPriceDetails(
            ref.current.values.floor,
            ref.current.values.serviceLiftAvailable,
            pincode
          );
          ref.current.handleChange('state')(
            res?.payload?.data?.result?.state ?? ''
          );
          ref.current.handleChange('city')(
            res?.payload?.data?.result?.city ?? ''
          );
        } else {
          ref.current.handleChange('billingState')(
            res?.payload?.data?.result?.state ?? ''
          );
          ref.current.handleChange('billingCity')(
            res?.payload?.data?.result?.city ?? ''
          );
        }
      } else {
        if (type == 'delivery') {
          ref.current.handleChange('state')('');
          ref.current.handleChange('city')('');
        } else {
          ref.current.handleChange('billingState')('');
          ref.current.handleChange('billingCity')('');
        }
      }
    });
  };

  const productList = isUserAuthorized ? priceDetails?.products || [] : items;

  console.log('values',)

  const getPriceDetails = async (
    floor?: any,
    serviceLiftAvailable?: string,
    pincode?: string
  ) => {
    console.log('serviceLiftAvailable', serviceLiftAvailable, floor)
    const payload = {
      productId: productList.map((u: any) => (u.productId ?? u.product_id)).join(','),
      quantity: productList.map((u: any) => u.quantity).join(','),
      comboId: productList.map((u: any) => u.comboId ?? 0).join(','),
      couponName: appliedCoupon,
      coupon: appliedCoupon ? 1 : 0,
      couponDiscountPercent: appliedCoupondiscount, //static for now
      floorCalculation: serviceLiftAvailable == 'available' ? false : true,
      floorCount: serviceLiftAvailable == 'available' ? 0 : Number(floor),
      pincode: pincode || guestDetails?.pincode || pin,
      walletChecked: walletChecked || false,

    };
    if (JSON.stringify(sendData) !== JSON.stringify(payload)) {
      setPayload(payload);
      await dispatch(fetchAllProducts(payload));
    }
  };

  // useEffect(() => {
  //   dispatch(fetchRequestedSettings(['config_applycoupon']));
  // }, []);


  useEffect(() => {
    getPriceDetails();
  }, [requestedSettings]);

  const hasFiredRef = useRef(false);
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
        event: 'InitiateCheckout',
        data: fb,
      };

      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq(fbqData.type, fbqData.event, fbqData.data);
      }

      hasFiredRef.current = true; // Prevent multiple firing
    }, 500); // Increased delay slightly for safety
    return () => clearTimeout(timeout); // Clear timeout on unmount or re-run
  }, []);

  const handleBusinessClose = () => {
    setBusinessModal(false);
    if (!businessModalSubmit) {
      ref.current.setFieldValue('isBuyingForBusiness', false);
    }
  };
  const handleBusinessSubmit = (formData: any) => {
    Object.keys(formData).map((key) => {
      ref.current.setFieldValue([key], formData[key]);
    });
    setBusinessModal(false);
    setBusinessModalSubmit(true);
  };

  const addlead = async (fields: any) => {
    try {
      if (!localStorage.getItem('cartLeadTemp')) {
        localStorage.setItem('cartLeadTemp', '11');

        try {
          // Destructure totals from priceDetails
          const { totals } = priceDetails;

          // Get the total amount
          const amt =
            totals?.find((val: any) => val.code === 'total')?.value ?? 0;

          // Prepare the post object
          const post: any = {
            ...fields,
            amountPaid: amt ?? 0,
            quantity: productList?.map((u: any) => u.quantity).join(','),
            productId: productList?.map((u: any) => u.product_id).join(','),
            comboId: productList?.map((u: any) => u.comboId ?? 0).join(','),
            productList,
          };

          // Dispatch the addCartLead action and await the response
          const res: any = await dispatch(addCartLead(post));

          // Check if the response was successful (code 200)
          if (res?.payload?.code === 200) {
            const leadId = res?.payload?.data?.data?.leadId;

            if (leadId) {
              // If leadId exists, store it in localStorage
              localStorage.setItem('cartLead', leadId);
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
            if (leadId) {
              const journeyRaw = sessionStorage.getItem('customerJourney');
              const customerJourney = journeyRaw ? JSON.parse(journeyRaw) : [];

              const customerJourneyData = {
                lead_mobile: post.telephone,
                journeyData: customerJourney,
                lead_id: leadId,
              };

              // Dispatch the customerJourneyDetails action
              await dispatch(customerJourenyDetails(customerJourneyData));
            }
          } else {
            // Handle failure (optional: log the error or show feedback)
            console.error(
              'Failed to add cart lead:',
              res?.payload?.message || 'Unknown error'
            );
          }
        } catch (error: any) {
          // Handle unexpected errors (optional: log the error or show feedback)
          console.error(
            'Error occurred while adding cart lead:',
            error?.message
          );
        } finally {
          // Always clean up by removing 'cartLeadTemp' from localStorage
          localStorage.removeItem('cartLeadTemp');
        }
      }
    } catch (error) {
      console.error('addlead', error);
    }
  };
  const handleChildData = (data: any) => {
    dispatch(setWalletCheckUpdate(data));
  };
  return (
    <div className={styles['cart-body']}>
      {productList.length > 0 ? (
        <>
          <Header />
          <div className={styles['cart-step']}>
            <div className="container-1240 px-sm-0">
              <div className="cart_error">
                <Formik
                  innerRef={ref}
                  initialValues={{
                    firstname: guestDetails.firstname || '',
                    telephone: guestDetails.telephone || '',
                    deliveryName:
                      guestDetails.deliveryName || guestDetails.firstname || '',
                    email: guestDetails.email || '',
                    isAlternateTelephone:
                      guestDetails.isAlternateTelephone || 'false',
                    alternateTelephone: guestDetails.alternateTelephone || '',
                    pincode: guestDetails.pincode || '',
                    society: guestDetails.society || '',
                    area: guestDetails.area || '',
                    landmark: guestDetails.landmark || '',
                    city: guestDetails.city || '',
                    state: guestDetails.state || '',
                    serviceLiftAvailable:
                      guestDetails.serviceLiftAvailable || 'available',
                    floor: guestDetails.floor || 0,
                    sameBillingAddress: guestDetails.sameBillingAddress ?? true,
                    billingName: guestDetails.billingName || '',
                    billingTelephone: guestDetails.billingTelephone || '',
                    billingPincode: guestDetails.billingPincode || '',
                    billingSociety: guestDetails.billingSociety || '',
                    billingArea: guestDetails.billingArea || '',
                    billingLandmark: guestDetails.billingLandmark || '',
                    billingCity: guestDetails.billingCity || '',
                    billingState: guestDetails.billingState || '',
                    createAccount: guestDetails.createAccount || false,
                    password: guestDetails.password || '',
                    confirmPassword: guestDetails.confirmPassword || '',
                    isBuyingForBusiness:
                      guestDetails.isBuyingForBusiness || false,
                    companyName: guestDetails.companyName || '',
                    companyAddress: guestDetails.companyAddress || '',
                    GSTNumber: guestDetails.GSTNumber || '',
                    isGuest: 1,
                    gst_sez: null,
                  }}
                  onSubmit={async (formData) => {
                    const post = {
                      ...formData,
                      isAlternateTelephone:
                        formData.alternateTelephone == ''
                          ? 'false'
                          : formData.isAlternateTelephone,
                    };
                    const fb: any = {
                      content_ids: [],
                      content_names: [],
                      content_type: 'product',
                      num_items: 0,
                      value: 0,
                      currency: 'INR',
                      contents: [],
                    };

                    // Populate fb object using map
                    productList.map((product: any) => {
                      fb.content_ids.push(product.sku);
                      fb.content_names.push(product.name);
                      fb.num_items += product.quantity;
                      fb.value +=
                        Number(product.special_price) -
                        Number(product.flat_off);

                      fb.contents.push({
                        id: product.sku,
                        quantity: product.quantity,
                        item_price:
                          Number(product.special_price) -
                          Number(product.flat_off),
                      });
                    });

                    const fbqData = {
                      type: 'track',
                      event: 'StartCheckout',
                      data: fb,
                    };
                    const beginCheckout = {
                      type: 'track',
                      event: 'begin_checkout',
                      data: fb,
                    };
                    if (
                      typeof window !== 'undefined' &&
                      Array.isArray(window.dataLayer)
                    ) {
                      window.dataLayer.push(beginCheckout);
                    }
                    if (
                      typeof window !== 'undefined' &&
                      typeof window.fbq === 'function'
                    ) {
                      window.fbq(fbqData.type, fbqData.event, fbqData.data);
                    }
                    if (isUserAuthorized) {
                      let delivery_address_id: any = '';
                      let billing_address_id: any = '';
                      const postnew = {
                        customer_id: customer_id,
                        firstname: formData.firstname,
                        telephone: formData.telephone,
                        postcode: formData.pincode,
                        society: formData.society,
                        area: formData.area,
                        landmark: formData.landmark || ' ',
                        pincode: formData.pincode,
                        city: formData.city,
                        state: formData.state,
                        deliveryName: formData.firstname,
                        email: formData.email,
                        sameBillingAddress: formData.sameBillingAddress,
                        companyAddress: formData.companyAddress,
                        companyName: formData.companyName,
                        billingTelephone:
                          formData.sameBillingAddress == true
                            ? formData.telephone
                            : formData.billingTelephone,
                        billingSociety:
                          formData.sameBillingAddress == true
                            ? formData.society
                            : formData.billingSociety,
                        billingArea:
                          formData.sameBillingAddress == true
                            ? formData.area
                            : formData.billingArea,
                        billingLandmark:
                          formData.sameBillingAddress == true
                            ? (formData.landmark || ' ')
                            : (formData.billingLandmark || ' '),
                        billingPincode:
                          formData.sameBillingAddress == true
                            ? formData.pincode
                            : formData.billingPincode,
                        billingState:
                          formData.sameBillingAddress == true
                            ? formData.state
                            : formData.billingState,
                        billingName:
                          formData.sameBillingAddress == true
                            ? formData.firstname
                            : formData.billingName,
                        billingCity:
                          formData.sameBillingAddress == true
                            ? formData.city
                            : formData.billingCity,
                        floor: formData.floor,
                        serviceLiftAvailable: formData.serviceLiftAvailable,
                        GSTNumber: formData.GSTNumber,
                        isBuyingForBusiness: formData.isBuyingForBusiness,
                        gst_sez: formData.gst_sez,
                      };

                      const post = {
                        customer_id: customer_id,
                        telephone: formData.telephone,
                        postcode: formData.pincode,
                        address1: formData.society,
                        address2: formData.area,
                        address3: formData.landmark,
                        firstname: formData.deliveryName.substring(
                          0,
                          formData.deliveryName.indexOf(' ')
                        ) || ' ',
                        lastname: formData.deliveryName.substring(
                          formData.deliveryName.indexOf(' ') || ' '
                        ),
                      };
                      await dispatch(addCustomerAddress(post)).then((res) => {
                        if (res?.payload?.code == 200) {
                          delivery_address_id =
                            res?.payload?.data?.data?.details?.addressDetails
                              ?.address_id || '';
                          return res;
                        }
                        return null;
                      });
                      if (!formData.sameBillingAddress) {
                        const post = {
                          customer_id: customer_id,
                          telephone: formData.billingTelephone,
                          postcode: formData.billingPincode,
                          address1: formData.billingSociety,
                          address2: formData.billingArea,
                          address3: formData.billingLandmark,
                          firstname: formData.billingName.substring(
                            0,
                            formData.billingName.indexOf(' ')
                          ),
                          lastname: formData.billingName.substring(
                            formData.billingName.indexOf(' ')
                          ),
                        };
                        await dispatch(addCustomerAddress(post)).then((res) => {
                          if (res?.payload?.code == 200) {
                            billing_address_id =
                              res?.payload?.data?.data?.details?.addressDetails
                                ?.address_id || '';
                            return res;
                          }
                          return null;
                        });
                      }
                      dispatch(
                        setGuestDetails({
                          ...postnew,
                          delivery_address_id: delivery_address_id,
                          billing_address_id: formData.sameBillingAddress
                            ? delivery_address_id
                            : billing_address_id,
                        })
                      );
                    } else {

                      dispatch(setGuestDetails(post));
                      const postData = {
                        name: formData.firstname,
                        telephone: formData.telephone,
                        email: formData.email,
                        pincode: formData.pincode,
                        city: formData.city,
                        leadId: localStorage.getItem('cartLead'),
                      };
                      dispatch(setLeadsDetails(postData));
                    }

                    try {
                      if (typeof window.webengage !== 'undefined' && window.webengage) {
                        const getLastName = (fullName = '') => {
                          const parts = fullName.trim().split(' ');
                          return parts.length > 1 ? parts.slice(1).join(' ') : ' ';
                        };

                        const webEngage = {
                          "First Name": formData.billingName?.split(' ')[0] || formData.firstname?.split(' ')[0] || '',
                          "Last Name": getLastName(formData.billingName) || getLastName(formData.firstname) || ' ',
                          "Phone Number": formData.billingTelephone || formData.telephone,
                          "City": formData.billingCity || formData.city,
                          "State": formData.billingState || formData.state,
                          "Country": "India",
                          "Address": formData.billingArea || formData.area,
                          "Postal Code": formData.billingPincode || formData.pincode,
                          "Source": "website",
                          "Page URL": "guest",


                        }
                        trackEvent('Shipping Details Updated', webEngage);

                      }
                    } catch (error) {
                      console.error('Webengage error')
                    }

                    router.push('/payment');
                  }}
                  validationSchema={validationSchema}
                  validateOnChange
                  enableReinitialize
                >
                  {({
                    errors,
                    touched,
                    values,
                    handleChange,
                    setFieldValue,
                  }: FormikProps<FormValues>) => (
                    <>
                      <Form>
                        <div className="wdRow mbBlock">
                          <div className="wdCol-12 wdCol-sm-12 wdCol-md-8 wdCol-lg-8">
                            <div className="attention">
                              {!isUserAuthorized && (
                                <LoginOrRegister
                                  errors={errors}
                                  touched={touched}
                                  handleChange={handleChange}
                                  handleContinue={handleContinue}
                                  values={values}
                                />
                              )}
                              <DeliveryBillingAddress
                                errors={errors}
                                touched={touched}
                                isContinued={isContinued}
                                values={values}
                                handleChange={handleChange}
                                getCityAndState={getCityAndState}
                                getPriceDetails={getPriceDetails}
                                isUserAuthorized={isUserAuthorized}
                                setFieldValue={setFieldValue}
                              />
                              <BuyingForBusiness guestDetails={guestDetails} values={values} />
                            </div>
                          </div>
                          <div className="wdCol-lg-4 wdCol-md-4 ">
                            <Sidebar
                              isContinued={isContinued}
                              priceDetails={priceDetails}
                              requestedSettings={requestedSettings}
                              discount={appliedCoupondiscount}
                              discountName={appliedCoupon}
                              sendWalletChecked={handleChildData}
                              values={values}
                            />
                          </div>
                        </div>
                      </Form>
                      <WsSidebar
                        isOpen={businessModal}
                        onClose={() => handleBusinessClose()}
                      >
                        <BuyingForBusinessMobile
                          handleSubmit={handleBusinessSubmit}
                          values={values}
                          open={businessModal}
                        />
                      </WsSidebar>
                    </>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <section className="container-1240">
            <BreadCrumbs addHome data={{ breadcrumbs }} />
            {/* <div className={`${styles['breadcrumbs']}`}><ul className="clearfix"><li><Link href="/">Home</Link></li><li>Wooden Street Checkout Cart</li></ul></div> */}
            <section className={`${styles['error']} ${styles['cart-empty']}`}>
              <div>
                <WsStaticImage
                  src={'/images/cart/empty-cart.svg'}
                  height={120}
                  width={180}
                  // loading="lazy"
                  quality={75}
                  alt="empty cart"
                  title="empty cart"
                />
                <p>Your shopping cart is empty!</p>
                <Link href="/" className={styles['commen_btn']}>
                  Continue Shopping{' '}
                </Link>
              </div>
            </section>
          </section>

          {/* <TopPicks /> */}
        </>
      )
      }
    </div >
  );
};

export default GuestBody;



