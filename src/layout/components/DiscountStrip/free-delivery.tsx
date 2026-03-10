import { setCookie } from 'cookies-next';
import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import { AppDispatch } from '@/store';
import {
  checkPin,
  checkPincode,
  setFastChange,
  setFastUpdate,
} from '@/store/features/commonSlice';
import { addPincodeLead } from '@/store/features/crmSlice';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { phoneRegex, postRegex } from '@/utils/commonValidations';
import styles from './style.module.scss';
import { getCookie } from '@/utils/common';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  open: boolean;
  handleModal: () => void;
}

const validationSchema = yup.object().shape({
  pincode: yup
    .string()
    .trim()
    .required('Kindly provide a valid pincode')
    .matches(postRegex, 'Please enter a valid Pincode')
    .test('len', 'Pincode Must be exactly 6 characters', (val: any) => {
      return val?.length == 6;
    }),
  telephone: yup
    .string()
    .trim()
    .nullable()
    .required('Kindly provide a valid mobile number')
    .matches(phoneRegex, 'Kindly provide a valid mobile number')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val ? val?.length == 10 : true;
    }),
});

const FreeDelivery: React.FC<Props> = ({ open, handleModal }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [pinText, setPinText] = useState<string>('');
  const [isThankOpen, setThankOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pinErrors, setPinErrors] = useState<string>('');
  const currentPinCode = getCookie('pincode');
  const [initialValues, setInit] = useState({
    pincode: currentPinCode,
    telephone: '',
  });
  useEffect(() => {
    setIsModalOpen(open);
  }, [open]);

  useEffect(() => {
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      const espJson = JSON.parse(exp);
      setInit({ pincode: espJson.pincode, telephone: espJson.phone });
    }
  }, []);

  useEffect(() => {
    if (isThankOpen) {
      setPinData();
    }
  }, [isThankOpen]);

  const setPinData = async () => {
    if (pinText?.length !== 6 || !isThankOpen) return; // Prevent unnecessary calls

    await dispatch(getStoreLocation({ pin: pinText }));

    setTimeout(() => {
      setThankOpen(false);
      handleModal();
    }, 4000);
  };

  const handleToggleModal = () => {
    setIsModalOpen(!isModalOpen);
    setThankOpen(false);
    handleModal();
  };

  const onSubmit = async (
    formData: any,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    setLoading(true);
    try {
      const data = formData;
      setSubmitting(false);
      const checkPinCode = await dispatch(checkPin({ pincode: data.pincode }))
        .then((res: any) => {
          if (res?.payload?.code === 200 && res?.payload?.data?.rows)
            return res?.payload?.data?.rows; //if (res?.error?.message)
          else setPinErrors('Delivery option not available on requested area.');
        })
        .catch((err: any) => console.error('error:', err));
      if (checkPinCode?.city) {
        setPinText(data.pincode);
        const ep = JSON.stringify({
          isOn: true,
          phone: data.telephone,
          pincode: data.pincode,
          city: checkPinCode?.city,
          plant: 'W001', // plant: checkPinCode?.pincodeData?.sap_store_code,
        });
        localStorage.setItem('expressSession', ep);
        dispatch(setFastChange());
        dispatch(setFastUpdate());
        setTimeout(() => {
          dispatch(setFastUpdate());
        }, 2000);
        const post: any = {
          sourceId: 95,
          pincode: data.pincode,
          mobile: data.telephone,
          city: checkPinCode?.city,
        };
        if (localStorage.customerDetails) {
          const customerDetails = JSON.parse(localStorage.customerDetails);
          post.customer_id = customerDetails.customer_id;
          post.email = customerDetails.email;
          post.name = customerDetails.firstname;
          if (customerDetails.lastname)
            post.name += ' ' + customerDetails.lastname;
        }
        const lead: any = await dispatch(addPincodeLead(post));

        const leadId = lead?.payload?.data?.data?.leadId;

        if (leadId) {
          setCookie('leadIdjour', leadId, {
            maxAge: 1 * 24 * 60 * 60,
            path: '/',
          });
          setCookie('leadIdjourMob', post.mobile, {
            maxAge: 1 * 24 * 60 * 60,
            path: '/',
          });
        }

        setThankOpen(true); // Update here after successful dispatch
        await dispatch(checkPincode({ pincode: data.pincode }))
          .then((res: any) => {
            if (res?.payload?.code === 200) {
              const checkPinCode = res?.payload?.data?.data;
              if (checkPinCode?.pincodeData) {
                const exp = JSON.parse(localStorage.expressSession);
                const epl = JSON.stringify({
                  ...exp,
                  plant: checkPinCode?.pincodeData?.sap_store_code,
                });
                localStorage.setItem('expressSession', epl);
              }
            }
          })
          .catch((err: any) => console.error('error:', err));
      }
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
  };
  return (
    <>
      <WsModal
        isOpen={true}
        onClose={handleToggleModal}
        mainClass="fast-delivery-wrpr"
      >
        <div className={styles['delivery-inner-block']}>
          <div className={styles['flexbox']}>
            <p className={styles['delivery-icon']}>
              <svg
                width={78}
                height={60}
                viewBox="0 0 78 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M52.1857 8.57422V44.4989H31.5255C31.4211 42.878 30.7037 41.3575 29.5188 40.2465C28.3339 39.1355 26.7706 38.5172 25.1462 38.5172C23.5219 38.5172 21.9586 39.1355 20.7737 40.2465C19.5888 41.3575 18.8713 42.878 18.767 44.4989H14.7236V8.57422H52.1857Z"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M73.4781 31.8199V44.4992H69.2253C69.1209 42.8782 68.4034 41.3579 67.2186 40.2468C66.0337 39.1357 64.4702 38.5174 62.846 38.5174C61.2217 38.5174 59.6584 39.1357 58.4735 40.2468C57.2886 41.3579 56.571 42.8782 56.4667 44.4992H52.1875V19.1406H61.0894L73.4781 31.8199Z"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M73.4781 31.8203V44.4996H69.2253C69.1209 42.8786 68.4034 41.3582 67.2186 40.2472C66.0337 39.1361 64.4702 38.5178 62.846 38.5178C61.2217 38.5178 59.6584 39.1361 58.4735 40.2472C57.2886 41.3582 56.571 42.8786 56.4667 44.4996H52.1875V31.8203H73.4781Z"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M25.1338 50.8394C28.6642 50.8394 31.5262 48.001 31.5262 44.4998C31.5262 40.9985 28.6642 38.1602 25.1338 38.1602C21.6033 38.1602 18.7412 40.9985 18.7412 44.4998C18.7412 48.001 21.6033 50.8394 25.1338 50.8394Z"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M62.8339 50.8394C66.3643 50.8394 69.2263 48.001 69.2263 44.4998C69.2263 40.9985 66.3643 38.1602 62.8339 38.1602C59.3034 38.1602 56.4414 40.9985 56.4414 44.4998C56.4414 48.001 59.3034 50.8394 62.8339 50.8394Z"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.28711 12.8008H9.56853"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.29004 21.2539H9.57145"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.29004 29.7051H9.57145"
                  stroke="#E27A34"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </p>
            <p className={styles['delivery-heading']}>
              Express Free Delivery
              <span className={`${styles['delivery-subhead']} mt-2 text-secondary700`}>
                Select from our fast-shipping products and have them at your
                doorstep.
              </span>
            </p>
          </div>
          {!isThankOpen ? (
            <Formik
              onSubmit={onSubmit}
              enableReinitialize={true}
              initialValues={initialValues}
              validationSchema={validationSchema}
            >
              {({ errors, values, touched, handleChange }) => (
                <Form className={styles.field__form}>
                  <div className={styles.formgroup}>
                    <label
                      htmlFor="pincode"
                      className={
                        values.pincode != '' ? styles.field__label : ''
                      }
                    >
                      Pincode
                    </label>
                    <Field
                      name="pincode"
                      id="pincode"
                      type="number"
                      maxLength={6}
                      placeholder="Enter Pincode"
                      className={
                        errors.pincode && touched.pincode
                          ? styles.texterror
                          : ''
                      }
                      onChange={(e: any) => {
                        setPinErrors('');
                        const text = e.target.value;
                        const numericValue = text.replace(/[^0-9]/g, '');
                        numericValue.length < 7 &&
                          handleChange('pincode')(numericValue);
                      }}
                    />
                    {errors.pincode && touched.pincode && (
                      <p>{errors.pincode}</p>
                    )}
                    {pinErrors && <p>{pinErrors}</p>}
                  </div>
                  {!initialValues.telephone && (
                    <div className={styles.formgroup}>
                      <label
                        htmlFor="telephone"
                        className={
                          values.telephone != '' ? styles.field__label : ''
                        }
                      >
                        Phone Number
                      </label>
                      <Field
                        type="tel"
                        id="telephone"
                        key="telephone"
                        name="telephone"
                        placeholder="Phone Number"
                        className={
                          errors.telephone && touched.telephone
                            ? styles.texterror
                            : ''
                        }
                        maxLength={10}
                        onChange={(e: any) => {
                          setPinErrors('');
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          numericValue.length < 11 &&
                            handleChange('telephone')(numericValue);
                        }}
                      />
                      {errors.telephone && touched.telephone && (
                        <p>{errors.telephone}</p>
                      )}
                    </div>
                  )}
                  <div className={`${styles.btngroup} text-left`} >
                    <WsButton
                      type="submit"
                      disabled={loading}
                      className={`${styles.updatebutton} !text-font15 !rounded-radius2 !py-2`}
                    >
                      SHOW PRODUCTS
                    </WsButton>
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <div className={styles.field__form}>
              <div className={styles.thankyou}>
                Thank you for submitting your details, based on your locations
                we've found products available at nearby your location.
              </div>
            </div>
          )}
        </div>
      </WsModal>
    </>
  );
};

export default FreeDelivery;
