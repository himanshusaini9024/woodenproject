import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { storeVisit } from '@/store/features/crmSlice';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { phoneRegex, postRegex } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface BookSubModalProps {
  isOpen?: boolean;
  //handleFastClose: any;
  //handleCloseSidebar: any;
}

const BookSubModal: React.FC<BookSubModalProps> = (
  {
    //handleFastClose,
    //handleCloseSidebar,
  }
) => {
  const currentDate = new Date().toISOString().split('T')[0];
  const initialValues = {
    name: '',
    phone: '',
    pincode: '',
    date: currentDate,
  };

  const validationSchema = yup.object({
    name: yup
      .string()
      .trim()
      .required('Please provide valid name.')
      .matches(/^[a-zA-Z. ]+$/, 'Please Enter Valid First Name'),
    phone: yup
      .string()
      .trim()
      .nullable()
      .required('Please provide 10 digit mobile no.')
      .matches(phoneRegex, 'Phone number is not valid')
      .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
        return val?.length === 10;
      }),
    pincode: yup
      .string()
      .trim()
      .required('Kindly provide a valid pincode')
      .matches(postRegex, 'Please enter a valid Pincode')
      .test('len', 'Pincode Must be exactly 6 characters', (val: any) => {
        return val?.length == 6;
      }),
  });
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [outError, setError] = useState('');
  // const [isThankOpen, setThankOpen] = useState(false);
  const [isShowThank, setShowThank] = useState(false);
  const [pinErrors, setPinErrors] = useState<string>('');
  const [pinDetails, setPinDetails] = useState<any>(null);
  const [showSelectField, setShowSelectField] = useState(false);

  const handleSubmit = async (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setLoading(true);
    try {
      setSubmitting(false);
      const post = {
        ...formData,
        city: pinDetails?.[0]?.city ?? '',
      };
      setShowThank(true);
      const leadId: any = await dispatch(storeVisit(post))
        .then((res: any) => {
          if (res?.payload?.code == 200) {
            resetForm();
          } else setError(res?.payload?.message || 'Something went wrong!!');
        })
        .catch((error: any) => {
          setError(error.message || 'Something went wrong!!');
        });

      if (leadId?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', leadId?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', post.phone, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
    } catch (error) {
      console.error('error', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    setShowSelectField(false);
  }, []);

  const handlePincodeChange = async (e: any) => {
    setPinErrors('');
    const pincode = e.target.value.replace(/[^0-9]/g, '');
    if (pincode.length <= 6) {
      if (pincode.length === 6) {
        try {
          const response: any = await dispatch(
            getStoreLocation({ pin: pincode })
          );
          if (response?.payload.length > 0) {
            setPinDetails(response.payload);
            setShowSelectField(true);
          } else {
            setPinErrors('Invalid pincode');
            setShowSelectField(false);
          }
        } catch (error) {
          setPinErrors('Error fetching pincode details');
          setShowSelectField(false);
        }
      }
    }
  };

  // const handleClose = () => {
  //   setShowThank(false);
  //   handleCloseSidebar();
  //   handleFastClose();
  // };

  return (
    <>
      {isShowThank ? (
        <div className={styles['innerwrpr-modal']} id="DropPriceboxSuccess">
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
              <span className='font-pangrammedium text-secondarytext block text-font20'>Booking Confirmed!</span>
              <p className='text-secondary600 font-pangramregular text-font14 '>You’ve successfully booked your slot for the store visit.</p>
              <Link className={styles['continue-btn']} href="/">
                Continue
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles['price-drop-sidebar']}>
          <div className={styles['price-drop-top']}>
            <span className={styles['price-img']}>
              <svg
                width="80"
                height="63"
                viewBox="0 0 30 27"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.5 13.0864V19.5C4.5 19.6989 4.57902 19.8897 4.71967 20.0303C4.86032 20.171 5.05109 20.25 5.25 20.25H18.75C18.9489 20.25 19.1397 20.171 19.2803 20.0303C19.421 19.8897 19.5 19.6989 19.5 19.5V13.0865"
                  stroke="#F3601E"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M5.06573 3.75H18.9343C19.0973 3.75 19.2558 3.80309 19.3859 3.90124C19.516 3.99939 19.6106 4.13725 19.6554 4.29396L21 9H3L4.34458 4.29396C4.38936 4.13725 4.48396 3.99939 4.61408 3.90124C4.7442 3.80309 4.90274 3.75 5.06573 3.75Z"
                  stroke="#F3601E"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M9 9V10.5C9 11.2956 8.68393 12.0587 8.12132 12.6213C7.55871 13.1839 6.79565 13.5 6 13.5C5.20435 13.5 4.44129 13.1839 3.87868 12.6213C3.31607 12.0587 3 11.2956 3 10.5V9"
                  stroke="#F3601E"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M15 9V10.5C15 11.2956 14.6839 12.0587 14.1213 12.6213C13.5587 13.1839 12.7956 13.5 12 13.5C11.2044 13.5 10.4413 13.1839 9.87868 12.6213C9.31607 12.0587 9 11.2956 9 10.5V9"
                  stroke="#F3601E"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M21 9V10.5C21 11.2956 20.6839 12.0587 20.1213 12.6213C19.5587 13.1839 18.7956 13.5 18 13.5C17.2044 13.5 16.4413 13.1839 15.8787 12.6213C15.3161 12.0587 15 11.2956 15 10.5V9"
                  stroke="#F3601E"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </span>
            <p className={styles['price-title']}>
              Book slot for store visit
              <span className={styles['price-subtitle']}>
                Plan Your Visit for Personalized Shopping and Special Deals!
              </span>
            </p>
          </div>
          <div className={styles['price-drop-form']}>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, handleChange }) => (
                <Form
                  autoCapitalize="off"
                  id="login_form_pop"
                  className={styles['form']}
                >
                  <div className={styles['input-group']}>
                    <div className={styles['input-field-right']}>
                      <Field
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Name*"
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const sv = text.replace(/[^a-zA-Z ]/g, '');
                          handleChange('name')(sv);
                        }}
                        className={`${styles['field__input']} ${errors.name && touched.name && styles['text-error']}`}
                      />
                      {errors.name && touched.name && (
                        <p className={styles['error-block']}>
                          {errors.name || 'Please provide your name.'}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={styles['input-group']}>
                    <div className={styles['input-field-right']}>
                      <Field
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Phone*"
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const mb = text.replace(/[^0-9]/g, '');
                          mb.length < 11 && handleChange('phone')(mb);
                        }}
                        className={`${styles['field__input']} ${errors.phone && touched.phone && styles['text-error']}`}
                      />
                      {errors.phone && touched.phone && (
                        <p className={styles['error-block']}>{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className={styles['input-group']}>
                    <div className={styles['input-field-right']}>
                      <Field
                        type="date"
                        id="date"
                        name="date"
                        placeholder="Select Date"
                        className={`${styles['field__input']} ${errors.date && touched.date && styles['text-error']}`}
                      />
                      {errors.date && touched.date && (
                        <p className={styles['error-block']}>{errors.date}</p>
                      )}
                    </div>
                  </div>
                  <div className={styles['input-group']}>
                    <div className={styles['input-field-right']}>
                      <Field
                        type="number"
                        id="pincode"
                        name="pincode"
                        placeholder="Pincode"
                        onChange={(e: any) => {
                          handlePincodeChange(e);
                          const text = e.target.value;
                          const mb = text.replace(/[^0-9]/g, '');
                          mb.length < 11 && handleChange('pincode')(mb);
                        }}
                        className={`${styles['field__input']} ${errors.pincode && touched.pincode && styles['text-error']}`}
                      />
                      {errors.pincode && touched.pincode && (
                        <p className={styles['error-block']}>
                          {errors.pincode}
                        </p>
                      )}
                      {pinErrors && (
                        <p className={styles['error-block']}>{pinErrors}</p>
                      )}
                      {outError && (
                        <p className={styles['error-block']}>{outError}</p>
                      )}
                    </div>
                  </div>

                  {pinErrors === '' && showSelectField && pinDetails && (
                    <div
                      className={styles['input-group']}
                      style={{ width: '100%' }}
                    >
                      <div className={styles['input-field-right']}>
                        <Field
                          as="select"
                          name="location"
                          className={styles['field__input']}
                        >
                          {pinDetails.length > 0 &&
                            pinDetails?.map((location: any) => (
                              <option key={location.id} value={location.id}>
                                {location.title}
                              </option>
                            ))}
                        </Field>
                      </div>
                    </div>
                  )}
                  <div className={styles['input-group-btn']}>
                    <WsButton
                      type="submit"
                      isLoading={loading}
                      className={`${styles['submit-btn']} btn-primary`}
                    >
                      Submit
                    </WsButton>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </>
  );
};

export default BookSubModal;
