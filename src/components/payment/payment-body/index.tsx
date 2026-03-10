// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import { clearCart } from '@/store/features/cartSlice';
import {
  checkPincode,
  fetchAllProducts,
  fetchRequestedSettings,
  fetchStateAndCity,
  getAllProducts,
  getRequestedSettings,
  getWalletChecked,
} from '@/store/features/commonSlice';
import { crmOrderConfirm } from '@/store/features/crmSlice';
import { getGuestDetails, setGuestDetails } from '@/store/features/guestSlice';
import { addOrder } from '@/store/features/orderSlice';
import { email, gstNumberRegex, phoneRegex } from '@/utils/commonValidations';
import { trackEvent } from '@/utils/webEngage';
import { useMediaQuery } from '@react-hook/media-query';
import { getCookie, setCookie } from 'cookies-next';
import { Form, Formik, FormikProps } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import * as yup from 'yup';
import DeviceModel from '../../../utils/getDevice';
import styles from './style.module.scss';
import { trackNitroEvent } from '@/utils/nitro';

const Header = dynamic(() => import('./header'), { ssr: false });
const Sidebar = dynamic(() => import('./sidebar'), { ssr: false });

const LeftSideContent = dynamic(import('./left-side-content'), { ssr: false });

const PaymentBody = () => {
  let oId: string;
  const pin = getCookie('pincode');
  const router = useRouter();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [sendData, setPayload] = useState({});
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state.cart);
  const guestDetailsFromStore = useSelector(getGuestDetails);
  const [guestDetails, setGuestDetail] = useState(() => {
    const savedGuestDetails = localStorage.getItem('guestDetails');

    return savedGuestDetails
      ? JSON.parse(savedGuestDetails)
      : guestDetailsFromStore;
  });

  const requestedSettings = useSelector(getRequestedSettings);
  const priceDetails = useSelector(getAllProducts);
  const isUserAuthorized = getCookie('isUserAuthenticated');
  const [isLoading, setIsLoading] = useState(false);
  const [isCompanyLoader, setIsCompanyLoader] = useState(false);
  const details: any = localStorage.getItem('customerDetails');
  const { customer_id = '' } = details?.length > 0 ? JSON.parse(details) : {};
  const walletChecked = useSelector(getWalletChecked);
  const ref: any = useRef(null);

  const validationSchema = () => {
    const nonAuthValidation = !isUserAuthorized && {
      firstname: yup
        .string()
        .trim()
        .required('Full Name is required')
        .matches(/^[a-zA-Z\s.]+$/, 'Please Provide Full Name.'),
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
        .required('Full Name is required')
        .matches(/^[a-zA-Z\s.]+$/, 'Please Provide Full Name.'),
      // .matches(fullNameRegex, 'Please Provide Full Name.'),
      pincode: yup
        .number()
        .nullable()
        .typeError('Please enter valid zip code.')
        .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
          return `${val}`.length == 6;
        })
        .label('Zip Code')
        .test(
          'pincode',
          'Please enter valid pincode',
          (pincode) =>
            !pincode ||
            dispatch(fetchStateAndCity(pincode)).then(
              (response: any) => response.payload?.code == 200
            )
        ),
      society: yup.string().required().label('Society'),
      area: yup.string().required().label('Area'),
      // landmark: yup.string().required().label('Landmark'),
      billingName: yup
        .string()
        .trim()
        .when('sameBillingAddress', (sameBillingAddress) => {
          if (!sameBillingAddress[0]) {
            return yup
              .string()
              .trim()
              .required('Full Name is required')
              .matches(/^[a-zA-Z\s.]+$/, 'Please Provide Full Name.');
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
              .test(
                'billingPincode',
                'Please enter valid pincode',
                (pincode) =>
                  !pincode ||
                  dispatch(fetchStateAndCity(pincode)).then(
                    (response: any) => response.payload?.code == 200
                  )
              )
              .label('Zip Code');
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
    alternateTelephone: number;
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
    billing_address_id?: any;
    delivery_address_id?: any;
  }

  type getFloorCharges = (floor: any, serviceLiftAvailable: string) => number;

  const getFloorCharges: getFloorCharges = (floor, serviceLiftAvailable) => {
    return serviceLiftAvailable == 'not-available' ? Number(floor) * 200 : 0;
  };
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [appliedCoupondiscount, setAppliedCouponDiscount] = useState();

  useEffect(() => {
    if (!sessionStorage.getItem('appliedCoupon')) {
      sessionStorage.setItem('appliedCoupon', requestedSettings?.[0]?.value);
      sessionStorage.setItem('appliedCoupondiscount', '20');
    }
    const cpDiscount = sessionStorage.getItem('appliedCoupondiscount');

    const cpName = sessionStorage.getItem('appliedCoupon');
    if (cpName) {
      setAppliedCoupon(cpName);
    }
    if (cpDiscount) {
      setAppliedCouponDiscount(cpDiscount);
    }
  }, []);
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
  const getCityAndState = (pincode: any, type: string) => {
    dispatch(fetchStateAndCity(pincode)).then((res: any) => {
      if (res.payload?.code == 200) {
        if (type == 'delivery') {
          ref.current.handleChange('state')(res.payload.data.result.state);
          ref.current.handleChange('city')(res.payload.data.result.city);
        } else {
          ref.current.handleChange('billingState')(
            res.payload.data.result.state
          );
          ref.current.handleChange('billingCity')(res.payload.data.result.city);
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
  const getPriceDetails = (floor?: any, serviceLiftAvailable?: string) => {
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
      couponDiscountPercent: appliedCoupondiscount, //static for now
      floorCalculation: serviceLiftAvailable == 'not-available',
      floorCount: Number(floor),
      pincode: guestDetails.pincode || pin,
      walletChecked: walletChecked || false,
    };
    if (JSON.stringify(sendData) !== JSON.stringify(payload)) {
      setPayload(payload);
      dispatch(fetchAllProducts(payload));
    }
  };

  useEffect(() => {
    dispatch(fetchRequestedSettings(['config_applycoupon']));
  }, []);

  useEffect(() => {
    const savedGuestDetails = localStorage.getItem('guestDetails');

    if (!savedGuestDetails) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { target, currentTarget, nativeEvent, view, ...safeGuestDetails } =
        guestDetailsFromStore;
      localStorage.setItem('guestDetails', JSON.stringify(safeGuestDetails));
      setGuestDetail(guestDetailsFromStore);
    } else {
      setGuestDetail(JSON.parse(savedGuestDetails));
    }

    getPriceDetails(guestDetails?.floor, guestDetails?.serviceLiftAvailable);
  }, [requestedSettings]);

  useEffect(() => {
    getPriceDetails(guestDetails?.floor, guestDetails?.serviceLiftAvailable);
  }, [guestDetails]);

  useEffect(() => {
    const savedGuestDetails = localStorage.getItem('guestDetails');

    if (guestDetailsFromStore !== savedGuestDetails) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { target, currentTarget, nativeEvent, view, ...safeGuestDetails } =
        guestDetailsFromStore;
      if (Object.keys(guestDetailsFromStore).length !== 0) {
        localStorage.setItem('guestDetails', JSON.stringify(safeGuestDetails));
      }
      const savedGuestDetails = localStorage.getItem('guestDetails');

      const newinfo = savedGuestDetails
        ? JSON.parse(savedGuestDetails)
        : guestDetailsFromStore;
      setGuestDetail(newinfo);
    }
  }, [guestDetailsFromStore]);

  const couponEntry = priceDetails?.totals?.find(
    (item) => item.code === 'coupon'
  );
  const delCharges = priceDetails?.totals?.find(
    (item) => item.code === 'delCharge'
  );
  const productNames =
    priceDetails?.products &&
    priceDetails?.products.map((p) => p.name).join(', ');
  const productIds =
    priceDetails?.products &&
    priceDetails?.products.map((p) => p.productId).join(', ');
  const couponCode =
    (couponEntry && couponEntry?.title?.match(/\(([^)]+)\)/)?.[1]) || '';
  const deliveryCharges = delCharges && delCharges?.value;
  const createOrderId = async (values: any) => {
    try {
      const checkPin = await dispatch(
        checkPincode({ pincode: values.pincode })
      ).then((res: any) => res?.payload?.data?.data);
      if (
        checkPin?.message == 'Delivery not available in the requested area.'
      ) {
        toast.error('Delivery not available in the requested area.');
        return 0;
      }
      let checkPin2 = checkPin;
      if (values.billingPincode !== values.pincode) {
        if (!values.billingPincode) checkPin2 = checkPin;
        else
          checkPin2 = await dispatch(
            checkPincode({ pincode: values.billingPincode })
          ).then((res: any) => res?.payload?.data?.data);
      }
      console.log('req.body', values);
      const params: any = {
        walletChecked: walletChecked,
        productIds: productList
          .map((u: any) => u.productId ?? u.product_id)
          .join(','),
        quantity: productList.map((u: any) => u.quantity).join(','),
        comboId: productList.map((u: any) => u.comboId ?? 0).join(','),
        email: values.email,
        telephone: values.telephone,
        firstname:
          values?.firstname?.substring(0, values?.firstname?.indexOf(' ')) ||
          values?.billingName ||
          values?.deliveryName,
        lastname:
          values.firstname && values.firstname.includes(' ')
            ? values.firstname.substring(values.firstname.indexOf(' ') + 1)
            : ' ',
        paymentFirstname: values.billingName,
        createAccount: values.createAccount,
        password: values.password,
        pincode: values.pincode,
        isGuest: isUserAuthorized ? 0 : 1,
        gstStatus: values.isBuyingForBusiness,
        gstinCode: values.GSTNumber,
        companyName: values.companyName,
        companyAddress: values.companyAddress,
        paymentCity: values.billingCity,
        shippingAddress1: values.society,
        shippingAddress2: values.area,
        shippingAddress3: values.landmark,
        shippingCity: !values.city
          ? (checkPin?.pincodeData?.city ?? '')
          : values.city,
        shippingPostcode: values.pincode,
        shippingZodeId: 0,
        shippingZone: !values.state
          ? (checkPin?.pincodeData?.state ?? '')
          : values.state,
        shippingState: !values.state
          ? (checkPin?.pincodeData?.state ?? '')
          : values.state,
        shippingCountry: 'India',
        paymentAddress1: values.billingSociety,
        paymentAddress2: values.billingArea,
        paymentAddress3: values.billingLandmark,
        paymentPostcode: values.billingPincode,
        paymentTelephone: values.billingTelephone,
        paymentZone: values.billingState,
        paymentMethod: '',
        total: priceDetails.priceToBePaid,
        currencyCode: 'INR',
        couponName: appliedCoupon,
        coupon: appliedCoupon ? 1 : 0,
        couponDiscountPercent: appliedCoupondiscount,
        floorCalculation: values.serviceLiftAvailable,
        couponNameDe:
          appliedCoupon === 'WS200' ? 'WS200' : requestedSettings?.[0]?.value,
        floorCount:
          values?.serviceLiftAvailable == 'available' ? 0 : values.floor,
        estimateDeliveryDate: checkPin.estimatedDeliveryDate,
        shippingAddressId: values.delivery_address_id || '',
        billingAddressId: values.billing_address_id || '',
        leadId: localStorage.getItem('cartLead') ?? '',
        gst_sez: values.gst_sez || null,
        paymentOption: values.paymentOption,
        sameBillingAddress: values.sameBillingAddress ?? true,
      };
      if (
        params.paymentAddress1 !== '' &&
        (!params.paymentCity || !params.paymentZone)
      ) {
        if (!params.paymentCity) params.paymentCity = checkPin2?.city ?? '';
        if (!params.paymentZone) params.paymentZone = checkPin2?.state ?? '';
      }
      if (!params.paymentAddress1) {
        params.billingAddressId = params.shippingAddressId;
        params.paymentFirstname = params?.firstname;
        params.paymentLastname = params?.lastname;
        params.paymentAddress1 = params.shippingAddress1;
        params.paymentAddress2 = params.shippingAddress2;
        params.paymentAddress3 = params.shippingAddress3;
        params.paymentCity = params.shippingCity;
        params.state = params.shippingState;
        params.paymentZone = params.shippingState;
        params.paymentPostcode = params.shippingPostcode;
        params.paymentTelephone = params.telephone;
      }
      if (!isUserAuthorized) {
        delete params.shippingAddressId;
        delete params.billingAddressId;
      }
      localStorage.setItem('cartTempLead', params.leadId);
      const response: any = await dispatch(addOrder(params));
      if (response?.payload?.code === 200) {
        localStorage.removeItem('cartLead');
        setIsLoading(false);
        oId = response?.payload?.data?.orderID;
        return response?.payload?.data;
      } else {
        toast.error(response?.error?.message);
        setIsLoading(false);
        return response?.error?.message;
      }
    } catch (error) {
      setIsLoading(false);
    }
  }; // const totalPayable = priceDetails.totals?.find((val: any) => val.code == 'total')?.value || 0; const priceToBePaid = priceDetails.priceToBePaid;

  const device = DeviceModel();
  const imageBaseUrl = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  const handlePayment = async (values: any) => {
    try {
      setIsLoading(true);
      const order: any = await createOrderId(values);
      const orderId: any = order?.razorpay?.id || order?.snapmint?.id;
      if (orderId) {
        const isSnapmint = values?.paymentOption === 'snapmint';

        if (isSnapmint) {
          try {
            if (typeof window.webengage !== 'undefined' && window.webengage) {
              const productImage = priceDetails?.products?.map((item) => {
                const firstImage = item.imageArray
                  ? item.imageArray[0]
                  : item.image;
                return firstImage ? `${imageBaseUrl}${firstImage}` : '';
              });
              const singleImage = priceDetails?.products?.length
                ? `${imageBaseUrl}${priceDetails.products[0].imageArray ? priceDetails.products[0].imageArray[0] : priceDetails.products[0].image}`
                : '';
              const firstProductUrl = priceDetails?.products?.length
                ? `${process.env.NEXT_PUBLIC_BASE_URL}/product/${priceDetails.products[0].url}`
                : '';

              const webEngage = {
                'Order ID': oId,
                'Product ID': productIds,
                'Coupon Code': couponCode,
                'Product Name': productNames,
                'Total Amount': parseFloat(priceDetails?.priceToBePaid) || 0,
                Currency: 'INR',
                'No. Of Products': priceDetails?.products?.length,
                'Product Details': priceDetails?.products,
                'Discount Amount': priceDetails?.totalSave,
                'Sub Total': parseFloat(priceDetails?.priceToBePaid),
                'Shipping Charges': parseFloat(deliveryCharges),
                Source: 'Website',
                'Page URL': 'payment',
                'Product Image': productImage,
                'Single Product Image': singleImage,
                'Product Url': firstProductUrl,
              };

              const paymentMethod = {
                method: 'Snapmint',
              };
              trackEvent('Payment Initiated', webEngage);

              trackEvent('Order Initiated', webEngage);
              trackEvent('Payment Method Selected', paymentMethod);
            }
            if (typeof window.nitro !== 'undefined' && window.nitro) {
              const productImage = priceDetails?.products?.map((item) => {
                const firstImage = item.imageArray
                  ? item.imageArray[0]
                  : item.image;
                return firstImage ? `${imageBaseUrl}${firstImage}` : '';
              });
              const singleImage = priceDetails?.products?.length
                ? `${imageBaseUrl}${priceDetails.products[0].imageArray ? priceDetails.products[0].imageArray[0] : priceDetails.products[0].image}`
                : '';
              const firstProductUrl = priceDetails?.products?.length
                ? `${process.env.NEXT_PUBLIC_BASE_URL}/product/${priceDetails.products[0].url}`
                : '';

              const nitroData = {
                'Order ID': oId,
                'Product ID': productIds,
                'Coupon Code': couponCode,
                'Product Name': productNames,
                'Total Amount': parseFloat(priceDetails?.priceToBePaid) || 0,
                Currency: 'INR',
                'No. Of Products': priceDetails?.products?.length,
                'Product Details': priceDetails?.products,
                'Discount Amount': priceDetails?.totalSave,
                'Sub Total': parseFloat(priceDetails?.priceToBePaid),
                'Shipping Charges': parseFloat(deliveryCharges),
                Source: 'Website',
                'Page URL': 'payment',
                'Product Image': productImage,
                'Single Product Image': singleImage,
                'Product Url': firstProductUrl,
              };

              const paymentMethod = {
                method: 'Snapmint',
              };
              trackNitroEvent('checkout', nitroData);
              trackNitroEvent('paymentMethod', paymentMethod);
            }
          } catch (error) {
            console.error('Webengage error');
          }
          const snapmintUrl = order?.snapmint?.redirect_url;
          const post = {
            orderId: order?.orderID,
            paymentAddress1: values.area,
            paymentAddress2: values.landmark,
            paymentPostcode: values.pincode,
            paymentCity: values.billingCity,
            paymentZone: values.city,
            paymentZoneId: 0,
            paymentMethod: '',
            device: device.toString(),
            leadId: localStorage.getItem('cartTempLead'),
            defaultGateway: 'snapmint',
          };
          dispatch(crmOrderConfirm({ ...post })).then(() => {
            localStorage.removeItem('cartTempLead');
          });
          window.location.href = snapmintUrl;
          return;
        }

        const isCouponValid =
          appliedCoupon === requestedSettings?.[0]?.value ||
          appliedCoupon === 'WS200';

        const razorpayKey = isCouponValid
          ? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
          : process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID_HDFC;

        const options = {
          key: razorpayKey,
          amount: parseFloat(priceDetails.priceToBePaid) * 100,
          currency: 'INR',
          name: 'Woodenstreet',
          description: '',
          order_id: orderId,
          modal: {
            ondismiss: function () {
              router.push('/payment');
            },
          },
          handler: async function (response: any) {
            const data = {
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaysorderID: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            };
            const post = {
              orderId: order?.orderID,
              paymentAddress1: values.area,
              paymentAddress2: values.landmark,
              paymentPostcode: values.pincode,
              paymentCity: values.billingCity,
              paymentZone: values.city,
              paymentZoneId: 0,
              paymentMethod: '',
              device: device.toString(),
              razorpayResponse: JSON.stringify(data),
              leadId: localStorage.getItem('cartTempLead'),
            };

            setIsCompanyLoader(true);
            // const result: any = await dispatch(updateOrder(post));
            if (true) {
              const leadId = localStorage.getItem('cartTempLead');
              const defaultGateway =
                appliedCoupon === requestedSettings?.[0]?.value
                  ? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
                  : process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID_HDFC;
              dispatch(
                crmOrderConfirm({ ...post, leadId, defaultGateway })
              ).then(() => {
                localStorage.removeItem('cartTempLead');
              });
              dispatch(clearCart());
              if (typeof window.smartech === 'function') {
                window.smartech(
                  'dispatch',
                  'checkout payment',
                  smartechData.data
                );
              }
              try {
                if (typeof window === 'undefined') return;
                if (
                  window.Unbxd &&
                  typeof window.Unbxd.trackMultiple === 'function'
                ) {
                  const visitId = getCookie('unbxd.visitId');
                  const userId = getCookie('unbxd.userId');
                  const payload = {
                    data: {
                      products: searchUnbxd,
                      url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment`,
                      referrer: `${process.env.NEXT_PUBLIC_BASE_URL}/guest`,
                      visit_type: 'new',
                      ver: window.Unbxd?.version || '4.0.28',
                      _uf: window.Unbxd?._uf,
                      visitId: visitId,
                    },
                    action: 'order',
                    uid: userId,
                    t: `${Date.now()}|${Math.random()}`,
                  };
                  console.log('🚀 ~ payload:', payload);

                  window.Unbxd.trackMultiple('order', searchUnbxd);
                  console.log(
                    '✅ Unbxd analytics trackMultiple done',
                    searchUnbxd
                  );
                } else {
                  console.warn('⚠️ Unbxd.trackMultiple not available yet.');
                }
              } catch (err) {
                console.error(
                  '❌ Unbxd analytics setup trackMultiple failed',
                  err
                );
              }
              const newCustomerId = order?.customerId;
              setCookie('orderId', order.orderID);
              setCookie('orderAmount', priceDetails.priceToBePaid);

              router.push(
                `/thank-you?order=${btoa(order?.orderID)}&payId=${btoa(newCustomerId)}`
              );
            } else {
            }
            // setIsCompanyLoader(false);
          },
          prefill: {
            name: values.firstname || '',
            contact: values.telephone,
          },
          notes: {
            address: 'Razorpay Corporate Office',
            merchant_order_id: order?.orderID,
          },
          theme: {
            color: '#2865c2',
          },
          method: {
            netbanking: true,
            card: true,
            credit_card: true,
            debit_card: true,
            upi: true,
            wallet: true,
            emi: true,
            cardless_emi: true,
            pay_later: true,
          },
          bank: {
            name: 'HDFC Bank',
          },
          config: {
            display: {
              blocks: {
                hdfc: {
                  //name for HDFC block
                  name: 'Pay using HDFC Bank',
                  instruments: [
                    {
                      method: 'card',
                      issuers: ['HDFC'],
                    },
                    {
                      method: 'netbanking',
                      banks: ['HDFC'],
                    },
                    {
                      method: 'wallet',
                      banks: ['payzapp'],
                    },
                    {
                      method: 'emi',
                      banks: ['HDFC'],
                    },
                  ],
                },
                banks: {
                  name: 'All Payment Options',
                  instruments: [
                    {
                      method: 'upi',
                    },
                    {
                      method: 'card',
                    },
                    {
                      method: 'netbanking',
                    },
                    {
                      method: 'wallet',
                    },
                    {
                      method: 'emi',
                    },
                  ],
                },
              },
              sequence: ['block.hdfc', 'block.banks'],
              preferences: {
                show_default_blocks: true,
              },
            },
          },

          retry: {
            enabled: true,
            max_count: 4,
          },
          timeout: 300,
          remember_customer: true,
          redirect: false,
          // redirect: true,// callback_url: 'https://your-server/callback_url',
          // config: {display: {blocks: {utib: {name: "Pay using HDFC Bank",instruments: [{method: "card",issuers: ["UTIB"]},{method: "netbanking",banks: ["UTIB"]},]},other: { //  name for other block
          //         name: "Other Payment modes",instruments: [{method: "card",issuers: ["ICIC"]},{method: 'netbanking',}]}},hide: [{method: "upi"}],
          //     sequence: ["block.utib", "block.other"],preferences: {show_default_blocks: false // Should Checkout show its default blocks? //     }}},
        };
        const paymentObject = new (window as any).Razorpay(options);
        try {
          if (typeof window.webengage !== 'undefined' && window.webengage) {
            const productImage = priceDetails?.products?.map((item) => {
              const firstImage = item.imageArray
                ? item.imageArray[0]
                : item.image;
              return firstImage ? `${imageBaseUrl}${firstImage}` : '';
            });
            const singleImage = priceDetails?.products?.length
              ? `${imageBaseUrl}${priceDetails.products[0].imageArray ? priceDetails.products[0].imageArray[0] : priceDetails.products[0].image}`
              : '';
            const firstProductUrl = priceDetails?.products?.length
              ? `${process.env.NEXT_PUBLIC_BASE_URL}/product/${priceDetails.products[0].url}`
              : '';

            const webEngage = {
              'Order ID': oId,
              'Product ID': productIds,
              'Coupon Code': couponCode,
              'Product Name': productNames,
              'Total Amount': parseFloat(priceDetails?.priceToBePaid) || 0,
              Currency: 'INR',
              'No. Of Products': priceDetails?.products?.length,
              'Product Details': priceDetails?.products,
              'Discount Amount': priceDetails?.totalSave,
              'Sub Total': parseFloat(priceDetails?.priceToBePaid),
              'Shipping Charges': parseFloat(deliveryCharges),
              Source: 'Website',
              'Page URL': 'payment',
              'Product Image': productImage,
              'Single Product Image': singleImage,
              'Product Url': firstProductUrl,
            };
            const paymentMethod = {
              method: 'Razorpay',
            };
            trackEvent('Payment Initiated', webEngage);

            trackEvent('Order Initiated', webEngage);
            trackEvent('Payment Method Selected', paymentMethod);
          }
          if (typeof window.nitro !== 'undefined' && window.nitro) {
            const productImage = priceDetails?.products?.map((item) => {
              const firstImage = item.imageArray
                ? item.imageArray[0]
                : item.image;
              return firstImage ? `${imageBaseUrl}${firstImage}` : '';
            });
            const singleImage = priceDetails?.products?.length
              ? `${imageBaseUrl}${priceDetails.products[0].imageArray ? priceDetails.products[0].imageArray[0] : priceDetails.products[0].image}`
              : '';
            const firstProductUrl = priceDetails?.products?.length
              ? `${process.env.NEXT_PUBLIC_BASE_URL}/product/${priceDetails.products[0].url}`
              : '';

            const nitroData = {
              'Order ID': oId,
              'Product ID': productIds,
              'Coupon Code': couponCode,
              'title': productNames,    // Product Name -> title
              'Total Amount': parseFloat(priceDetails?.priceToBePaid) || 0,
              Currency: 'INR',
              'No. Of Products': priceDetails?.products?.length,
              'Product Details': priceDetails?.products,
              'Discount Amount': priceDetails?.totalSave,
              'Sub Total': parseFloat(priceDetails?.priceToBePaid),
              'Shipping Charges': parseFloat(deliveryCharges),
              Source: 'Website',
              'Page URL': 'payment',
              'Product Image': productImage,
              'Single Product Image': singleImage,
              'Product Url': firstProductUrl,
            };

            const paymentMethod = {
              method: 'Razorpay',
            };
            trackNitroEvent('checkout', nitroData);
            trackNitroEvent('paymentMethod', paymentMethod);
          }
        } catch (error) {
          console.error('Webengage error');
        }

        paymentObject.on('payment.failed', function (response) {
          if (typeof window.smartech === 'function') {
            window.smartech(
              'dispatch',
              'Error occurred Payment.failed',
              smartechData.data
            );
          }
          try {
            if (typeof window.webengage !== 'undefined' && window.webengage) {
              const paymentMode =
                response.error?.metadata?.method ||
                response.error?.source ||
                'unknown';
              const transactionId = response.razorpay_payment_id || 'N/A';

              const webEngage = {
                value: priceDetails?.priceToBePaid,
                currency: 'INR',
                contents: fbqDataContent,
                Reason: response.error.description,
                'Order ID': oId,
                'Payment Mode': paymentMode,
                'Transaction ID': transactionId,
                'Total Amount': parseFloat(priceDetails?.priceToBePaid) || 0,
              };
              trackEvent('Payment Failed', webEngage);
            }
          } catch (error) {
            console.error('Webengage error');
          }
          setIsCompanyLoader(false);
          toast.error('Payment Failed. Please try again');
          alert(response.error.description);
        });
        paymentObject.open();
      }
    } catch (error) {
      console.error('paymentObject:', error);
    }
    setIsCompanyLoader(false);
    setIsLoading(false);
  };

  // ----- Product Purchase Smart Tech ---
  const processProductData = (products: any[]) => {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || '';
    const IMAGE_BASE_URL =
      process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL || '';

    return products.map((product) => ({
      ...product,
      url: `${BASE_URL}/product/${product.url}`,
      image: product.image ? `${IMAGE_BASE_URL}${product.image}` : '',
      icon: product.icon ? `${IMAGE_BASE_URL}${product.icon}` : '',
    }));
  };

  const updatedProducts =
    priceDetails?.products && processProductData(priceDetails?.products);
  const totalCartQuantity =
    updatedProducts &&
    updatedProducts.reduce((sum, product) => sum + product.cartQuantity, 0);

  const fbqDataContent =
    updatedProducts &&
    updatedProducts.map((product) => ({
      id: product?.productId,
      quantity: product?.cartQuantity,
      content_name: product?.name,
      item_price: product?.special_price,
    }));

  const fbqData = {
    type: 'track',
    event: 'Purchase',
    data: {
      value: priceDetails?.priceToBePaid,
      currency: 'INR',
      contents: fbqDataContent,
    },
  };
  console.log('🚀 ~ PaymentBody ~ fbqData:', fbqData);

  const smartechData = {
    type: 'dispatch',
    event: 'Product Purchase',
    data: {
      selling_price: priceDetails?.priceToBePaid,
      amount: parseFloat(priceDetails?.totals?.[1]?.value) || 0,
      total_prqt: totalCartQuantity,
      orderid: 'N/A',
      currency: 'INR',
      items: updatedProducts,
    },
  };

  const userDataSt = JSON.parse(details);
  const smartechDataList = {
    type: 'contact',
    event: '3',
    data: {
      'pk^mobile': userDataSt?.telephone,
      email: userDataSt?.email,
      PINCODE: userDataSt?.pincode || '313001',
      DEVICE: device.toString(),
    },
  };

  if (typeof window.smartech === 'function') {
    window.smartech('dispatch', smartechData.event, smartechData.data);
    window.smartech('contact', smartechDataList.event, smartechDataList.data);
  }

  const searchUnbxd =
    updatedProducts &&
    updatedProducts.map((product) => ({
      pid: String(product?.productId),
      qty: String(product?.cartQuantity),
      price: String(product?.special_price),
    }));

  // ----- Product Purchase Smart Tech ---

  return (
    <div className={styles['cart-body']}>
      {isLoading || isCompanyLoader ? (
        <>
          <div className={styles.modalOverlay} />
          <section className="container-1240">
            <div className={styles['paymentLoader']}>
              <div className={styles['loader']}></div>
            </div>
          </section>
        </>
      ) : productList?.length > 0 ? (
        <>
          <Script
            id="razorpay-checkout-js"
            src="https://checkout.razorpay.com/v1/checkout.js"
            strategy="lazyOnload"
          />
          <Header isUserAuthorized={isUserAuthorized} />
          <div className={styles['cart-step']}>
            <div className="container-1240 px-sm-0">
              <div className="cart_error">
                <Formik<FormValues>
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
                    landmark: guestDetails.landmark || ' ',
                    city: guestDetails.city || '',
                    state: guestDetails.state || '',
                    serviceLiftAvailable:
                      guestDetails.serviceLiftAvailable || 'available',
                    floor: `${guestDetails.floor}` || '0',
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
                    billing_address_id: guestDetails?.billing_address_id,
                    delivery_address_id: guestDetails?.delivery_address_id,
                    isGuest: isUserAuthorized ? 0 : 1,
                    paymentOption: 'razorpay',
                  }}
                  onSubmit={(formData) => {
                    console.log('test', formData);

                    dispatch(setGuestDetails(formData));
                    handlePayment(formData);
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
                      <div className="wdRow mbBlock !mt-3">
                        {/* <Main /> */}
                        <LeftSideContent
                          guestDetails={guestDetails}
                          setGuestDetailPincode={setGuestDetail}
                          handleChange={handleChange}
                          errors={errors}
                          touched={touched}
                          values={values}
                          getCityAndState={getCityAndState}
                          getPriceDetails={getPriceDetails}
                          isMobile={isMobile}
                          setFieldValue={setFieldValue}
                          isUserAuthorized={isUserAuthorized}
                          customer_id={customer_id}
                          priceDetails={priceDetails}
                        />
                        <Form
                          className={`${isMobile ? 'px-0' : ''} wdCol-lg-4 wdCol-md-4`}
                        >
                          <Sidebar
                            priceDetails={priceDetails}
                            requestedSettings={requestedSettings}
                            discount={appliedCoupondiscount}
                            discountName={appliedCoupon}
                          />
                          <div className={styles['payment-return']}>
                            <span className={styles['p-return-img']}>
                              <WsStaticImage
                                src={'/images/pay-return.svg'}
                                alt="coupon"
                                width={30}
                                height={30}
                                quality={75}
                                // loading="lazy"
                              />
                            </span>
                            <p>
                              Safe and secure payments. Easy return. 100%
                              Authentic products.
                            </p>
                          </div>
                        </Form>
                      </div>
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
            {/* <div className={`${styles['breadcrumbs']}`}><ul className="clearfix"><li><Link href="/">Home</Link></li><li>Wooden Street Checkout Cart</li></ul></div> */}
            <section className={`${styles['error']} ${styles['cart-empty']}`}>
              {/*   <WsStaticImage src={'/images/cart/empty-cart.svg'}height={120} width={180}loading="lazy"quality={75}alt="empty cart"title="empty cart"/>*/}
              {/* <div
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
              </div> */}
              {/* <p>Your shopping cart is empty!</p><Link href="/" className={styles['commen_btn']}>Continue Shopping{' '}</Link> */}
              <WsStaticImage
                src={'/images/cart/empty-cart.svg'}
                height={120}
                width={180}
                // loading="lazy"
                quality={75}
                alt="empty cart"
                title="empty cart"
                className="mx-auto mb-4"
              />
              <p>Your shopping cart is empty!</p>
              <Link
                href="/"
                className={`${styles['commen_btn']} inline-block mt-3`}
              >
                Continue Shopping{' '}
              </Link>
            </section>
          </section>
        </>
      )}
    </div>
  );
};

export default PaymentBody;
