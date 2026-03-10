import { usePopStateHandlerforForms } from '@/hooks/useMobileFilter';
import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup';

import { AppDispatch } from '@/store';
import { addRequestcallback } from '@/store/features/crmSlice';
import { email, phoneRegex } from '@/utils/commonValidations';
import { useMediaQuery } from '@react-hook/media-query';
import WsStaticImage from '../WsStaticImage';
import styles from './style.module.scss';
import { checkPin } from '@/store/features/commonSlice';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import { getCookie } from 'cookies-next';
const WsSidebar = dynamic(() => import('../WsSidebar'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
interface RequestCallProps {
  onClose: () => void;
}
const validationSchema = yup.object().shape({
  firstname: yup
    .string()
    .trim()
    .required(' ')
    .matches(/^[a-zA-Z. ]+$/, ' '),
  lastname: yup
    .string()
    .trim()
    .required(' ')
    .matches(/^[a-zA-Z. ]+$/, ' '),
  email: yup.string().trim().required(' ').matches(email, 'Invalid email'),
  phone: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, ' ')
    .test('len', ' ', (val: any) => {
      return val?.length === 10;
    }),
  pincode: yup
    .string()
    .trim()
    .required(' ')
    .test('len', ' ', (val: any) => {
      return val?.length === 6;
    }),
  city: yup.string().trim().required(' '),
  notes: yup.string().trim().required(' '),
});
const initialValue = {
  customer_id: 0,
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  city: '',
  pincode: '',
  notes: '',
  token: '',
  url: '',
  state: 'callback',
  request_type: 'callback',
};
const RequestModal: React.FC<RequestCallProps> = ({ onClose }) => {
  const [isOpen, setOpen] = useState(false);
  const [errorText, setError] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [isSubmit, setSubmit] = useState(false);
  const [isAllClose, setAllClose] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [isSideOpen, setSideOpen] = useState(false);
  const [initialValues, setInitialValues] = useState(initialValue);
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  useEffect(() => {
    if (localStorage.customerDetails) {
      const cust = JSON.parse(localStorage.customerDetails);
      const initial = initialValues;
      initial.firstname = cust.firstname;
      initial.email = cust.email;
      initial.lastname = cust.lastname;
      setInitialValues(initial);
    }
    setOpen(true);
    setSubmit(false);
    setTimeout(() => {
      setSideOpen(true);
    }, 100);
    setAllClose(false);
  }, []);
  const handlePinChange = (e: any, setFieldValue: any) => {
    const text = e.target.value;
    isDisabled && setDisabled(false);
    const numericValue = text.replace(/[^0-9]/g, '');
    if (numericValue?.length <= 6) {
      setFieldValue('pincode', numericValue);
      setFieldValue('city', '');
    }
    if (numericValue?.length === 6) fetchStore(numericValue, setFieldValue);
  };
  const fetchStore = async (pin: string, setFieldValue: any) => {
    await dispatch(checkPin({ pincode: pin }))
      .then((res: any) => {
        if (res?.payload?.code === 200) {
          const row = res?.payload?.data?.rows;
          setFieldValue('city', row?.city);
          setDisabled(true);
        }
      })
      .catch((err: any) => console.error('error:', err));
  };
  const handleSubmit = (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    try {
      setLoading(true);
      dispatch(addRequestcallback(formData))
        .then((res: any) => {
          setSubmit(true);
          resetForm();
          if (res?.payload?.code == 200) {
            isUserAuthorized && fetchzendesk(formData);
            setTimeout(() => {
              setSideOpen(false);
            }, 3000);
            setTimeout(() => {
              setOpen(false);
              setSubmit(false);
              onClose();
            }, 5000);
          }
        })
        .catch((error) => {
          setError(error.message || 'Something went wrong!!');
        });
      setSubmitting(false);
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(true);
    if (!loading) setInitialValues(initialValue);
  };
  const fetchzendesk = async (values: any) => {
    try {
      try {
        console.log('values', values);
        const formData = new FormData();
        formData.append('subject', values.notes);
        formData.append('description', values.notes);
        formData.append('status', '2');
        formData.append('priority', '1');
        formData.append('type', 'CRM_Callback request');

        const token = getCookie('woodenstreetUserAuthToken');

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/create-ticket`,
          {
            method: 'POST',
            body: formData,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        await res.json();
      } catch (error) {
        console.error('fetchzendesk error:', error);
      }

      // const subject = formData.request_type;
      // const body = formData.notes;
      // const orderId = 'Request Callback';
      // const ticket = { issueType: subject, message: body, orderId };
      // await dispatch(addZendeskticket(ticket));
    } catch (error) {
      console.error('fetchzendesk error:', error);
    }
  };
  const setClose = () => {
    setTimeout(() => {
      setSideOpen(false);
      setOpen(false);
      setSubmit(false);
    }, 100);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  usePopStateHandlerforForms({
    active: isSideOpen,
    onClose: setClose,
  });
  return (
    <>
      {isAllClose ? (
        <></>
      ) : isMobile ? (
        <WsSidebar
          isOpen={isSideOpen}
          onClose={setClose}
          title={
            <div className={styles['request-head']}>Request a Callback</div>
          }
        >
          {isSubmit ? (
            <div
              className={`${styles['thankyouModal']} ${styles['thankyouMobile']}`}
            >
              <div className={styles['thanku-success-msg']}>
                <WsStaticImage
                  height={70}
                  width={70}
                  alt="thankypo"
                  src={'/images/footer/tick.gif'}
                  className={`${styles['lazy loaded']} mx-auto block`}
                />
                <span>Thank you!</span>
                <p>for showing interest! We will get back to you shortly.</p>
                <Link
                  href="/"
                  onClick={(e: any) => {
                    e.preventDefault();
                    onClose(); // setSubmit(false);
                  }}
                >
                  Continue Shopping
                </Link>
                <small className={styles['text-bottom']}>
                  We respect your privacy. Your information is safe and will
                  never be shared.
                </small>
              </div>
            </div>
          ) : (
            <>
              <p>Fill in the details and we will get back to you shortly.</p>
              <div className={styles['request-call-middle']}>
                {/* <div className={styles['request-call-mobile']}></div> */}
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                  enableReinitialize
                >
                  {({
                    values,
                    errors,
                    touched,
                    setFieldValue,
                    handleChange,
                  }) => (
                    <Form className={styles['form']}>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="firstname"
                            className={
                              values.firstname != '' ? styles.field__label : ''
                            }
                          >
                            First Name
                          </label>
                          <Field
                            type="text"
                            id="firstname"
                            name="firstname"
                            placeholder="First Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('firstname')(str);
                            }}
                            className={`field-input ${styles['field-input']} ${errors.firstname && touched.firstname ? styles['text-error'] : ''}`}
                          />
                          {errors.firstname && touched.firstname && (
                            <p className={styles['error-block']}>
                              Please provide valid name
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="lastname"
                            className={
                              values.lastname != '' ? styles.field__label : ''
                            }
                          >
                            Last Name
                          </label>
                          <Field
                            type="text"
                            id="lastname"
                            name="lastname"
                            placeholder="Last Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('lastname')(str);
                            }}
                            className={`${styles['field-input']} field-input ${errors.lastname && touched.lastname ? styles['text-error'] : ''}`}
                          />
                          {errors.lastname && touched.lastname && (
                            <p className={styles['error-block']}>
                              Please provide valid name
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="email"
                            className={
                              values.email != '' ? styles.field__label : ''
                            }
                          >
                            Email
                          </label>
                          <Field
                            type="text"
                            id="email"
                            name="email"
                            placeholder="Email Address *"
                            className={`${styles['field-input']} field-input ${errors.email && touched.email ? styles['text-error'] : ''}`}
                          />
                          {errors.email && touched.email && (
                            <p className={styles['error-block']}>
                              Please provide valid email
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="phone"
                            className={
                              values.phone != '' ? styles.field__label : ''
                            }
                          >
                            Phone
                          </label>
                          <Field
                            id="phone"
                            name="phone"
                            type="text"
                            maxLength={10}
                            placeholder="TelePhone Number *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const numericValue = text.replace(/[^0-9]/g, '');
                              handleChange('phone')(numericValue);
                            }}
                            className={`${styles['field-input']} field-input ${errors.phone && touched.phone ? styles['text-error'] : ''}`}
                          />
                          {errors.phone && touched.phone && (
                            <p className={styles['error-block']}>
                              Please provide 10 digit mobile no.
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="pincode"
                            className={
                              values.pincode != '' ? styles.field__label : ''
                            }
                          >
                            Pincode
                          </label>
                          <Field
                            type="number"
                            id="pincode"
                            name="pincode"
                            placeholder="Pincode *"
                            onChange={(e: any) =>
                              handlePinChange(e, setFieldValue)
                            }
                            className={`${styles['field-input']} field-input ${errors.pincode && touched.pincode ? styles['text-error'] : ''}`}
                          />
                          {((errors.pincode && touched.pincode) ||
                            (errors.city && touched.city)) && (
                            <p className={styles['error-block']}>
                              Please provide 6 digit valid pincode
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="city"
                            className={
                              values.city != '' ? styles.field__label : ''
                            }
                          >
                            City
                          </label>
                          <Field
                            type="text"
                            id="city"
                            name="city"
                            value={values.city}
                            placeholder="City *"
                            disabled={isDisabled}
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('city')(str);
                            }}
                            className={`${styles['field-input']} field-input ${errors.city && touched.city ? styles['text-error'] : ''}`}
                          />
                          {errors.city && touched.city && (
                            <p className={styles['error-block']}>
                              Please provide city
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-12 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="notes"
                            className={
                              values.notes != '' ? styles.field__label : ''
                            }
                          >
                            Message
                          </label>
                          <Field
                            type="text"
                            as="textarea"
                            id="notes"
                            name="notes"
                            placeholder="Message *"
                            className={`${styles['field-input']} field-input  h-70 ${errors.notes && touched.notes ? styles['text-error'] : ''}`}
                          />
                          {errors.notes && touched.notes && (
                            <p className={styles['error-block']}>
                              Please enter message
                            </p>
                          )}
                          {errorText !== '' && (
                            <p className={styles['error-block']}>{errorText}</p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-12 wdCol-12">
                        <button
                          type="submit"
                          className="btn btn-primary submit-btn"
                        >
                          Submit
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </>
          )}
        </WsSidebar>
      ) : isSubmit && !isMobile ? (
        <WsModal
          isOpen={isSubmit}
          mainClass={'thank-modal'}
          onClose={() => setAllClose(true)}
        >
          <div className={styles['thankyouModal']}>
            <div className={`${styles['thanku-success-msg']} mx-auto block`}>
              <div
                id="commonThClose"
                className={styles['swpmodal-close']}
                onClick={() => setAllClose(true)}
              >
                x
              </div>
              <WsStaticImage
                height={70}
                width={70}
                alt="thankypo"
                src={'/images/footer/tick.gif'}
                className={`${styles['lazy loaded']} mx-auto block`}
              />
              <span>Thank you!</span>
              <p>for showing interest! We will get back to you shortly.</p>
              <Link
                href="/"
                onClick={(e: any) => {
                  e.preventDefault();
                  onClose(); // setSubmit(false);
                }}
              >
                Continue Shopping
              </Link>
              <small className={styles['text-bottom']}>
                We respect your privacy. Your information is safe and will never
                be shared.
              </small>
            </div>
          </div>
        </WsModal>
      ) : (
        <WsModal
          isOpen={isOpen}
          onClose={onClose}
          mainClass={'request-call-modal'}
        >
          <div className={styles['request-call-back']}>
            <div className={styles['request-call-top']}>
              <h3>Request a Callback</h3>
              <p>Fill in the details and we will get back to you shortly.</p>
            </div>
            <div className={styles['request-call-middle']}>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
              >
                {({ values, errors, touched, setFieldValue, handleChange }) => (
                  <Form className={styles['form']}>
                    <div className="wdRow wdgx-3">
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="firstname"
                            className={
                              values.firstname != '' ? styles.field__label : ''
                            }
                          >
                            First Name
                          </label>
                          <Field
                            type="text"
                            id="firstname"
                            name="firstname"
                            placeholder="First Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('firstname')(str);
                            }}
                            className={`field-input ${styles['field-input']} ${errors.firstname && touched.firstname ? styles['text-error'] : ''}`}
                          />
                          {errors.firstname && touched.firstname && (
                            <p className={styles['error-block']}>
                              Please provide valid name
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="lastname"
                            className={
                              values.lastname != '' ? styles.field__label : ''
                            }
                          >
                            Last Name
                          </label>
                          <Field
                            type="text"
                            id="lastname"
                            name="lastname"
                            placeholder="Last Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('lastname')(str);
                            }}
                            className={`${styles['field-input']} field-input ${errors.lastname && touched.lastname ? styles['text-error'] : ''}`}
                          />
                          {errors.lastname && touched.lastname && (
                            <p className={styles['error-block']}>
                              Please provide valid name
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="email"
                            className={
                              values.email != '' ? styles.field__label : ''
                            }
                          >
                            Email
                          </label>
                          <Field
                            type="text"
                            id="email"
                            name="email"
                            placeholder="Email Address *"
                            className={`${styles['field-input']} field-input ${errors.email && touched.email ? styles['text-error'] : ''}`}
                          />
                          {errors.email && touched.email && (
                            <p className={styles['error-block']}>
                              Please provide valid email
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="phone"
                            className={
                              values.phone != '' ? styles.field__label : ''
                            }
                          >
                            Phone Number
                          </label>
                          <Field
                            id="phone"
                            name="phone"
                            type="text"
                            maxLength={10}
                            placeholder="Phone Number *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const numericValue = text.replace(/[^0-9]/g, '');
                              handleChange('phone')(numericValue);
                            }}
                            className={`${styles['field-input']} field-input ${errors.phone && touched.phone ? styles['text-error'] : ''}`}
                          />
                          {errors.phone && touched.phone && (
                            <p className={styles['error-block']}>
                              Please provide 10 digit mobile no.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="pincode"
                            className={
                              values.pincode != '' ? styles.field__label : ''
                            }
                          >
                            Pincode
                          </label>
                          <Field
                            type="text"
                            id="pincode"
                            name="pincode"
                            maxLength={6}
                            placeholder="Pincode *"
                            onChange={(e: any) =>
                              handlePinChange(e, setFieldValue)
                            }
                            className={`${styles['field-input']} field-input ${errors.pincode && touched.pincode ? styles['text-error'] : ''}`}
                          />
                          {((errors.pincode && touched.pincode) ||
                            (errors.city && touched.city)) && (
                            <p className={styles['error-block']}>
                              Please provide 6 digit valid pincode
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-6 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="city"
                            className={
                              values.city != '' ? styles.field__label : ''
                            }
                          >
                            City
                          </label>
                          <Field
                            type="text"
                            id="city"
                            name="city"
                            value={values.city}
                            placeholder="City *"
                            disabled={isDisabled}
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              handleChange('city')(str);
                            }}
                            className={`${styles['field-input']} field-input ${errors.city && touched.city ? styles['text-error'] : ''}`}
                          />
                          {errors.city && touched.city && (
                            <p className={styles['error-block']}>
                              Please provide city
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-12 wdCol-12">
                        <div className={`${styles['input-group']} input-group`}>
                          <label
                            htmlFor="notes"
                            className={
                              values.notes != '' ? styles.field__label : ''
                            }
                          >
                            Message
                          </label>
                          <Field
                            type="text"
                            as="textarea"
                            id="notes"
                            name="notes"
                            placeholder="Message *"
                            className={`${styles['field-input']} field-input  h-70 ${errors.notes && touched.notes ? styles['text-error'] : ''}`}
                          />
                          {errors.notes && touched.notes && (
                            <p className={styles['error-block']}>
                              Please enter message
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-sm-12 wdCol-12">
                        <button
                          type="submit"
                          className="btn btn-primary submit-btn "
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </WsModal>
      )}
    </>
  );
};

export default RequestModal;
