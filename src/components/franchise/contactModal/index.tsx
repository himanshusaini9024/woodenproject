import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { usePopStateHandlerforForms } from '@/hooks/useMobileFilter';
import { AppDispatch } from '@/store';
import { addRequestcallback } from '@/store/features/crmSlice';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  isVisible: boolean;
  handleModal: () => void;
}
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  city: '',
  pincode: '',
  occupation: '',
  job: '',
  sourceId: 49,
};

const validationSchema = yup.object().shape({
  job: yup.string().trim().required(' '),
  city: yup.string().trim().required(' '),
  fullname: yup.string().trim().required(' '),
  occupation: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  mobile: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
  pincode: yup
    .number()
    .nullable()
    .typeError('Please enter valid zip code.')
    .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
      return `${val}`.length == 6;
    }),
});
const CustomizeProductMobile: React.FC<Props> = ({
  isVisible,
  handleModal,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [checked, toggleChecked] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [checked1, toggleChecked1] = useState(false);
  const [isThankOpen, setThankIsOpen] = useState(false);
  const setCheck = (type: boolean) => toggleChecked(type);
  const setCheck1 = (type: boolean) => toggleChecked1(type);
  useEffect(() => {
    setIsOpen(isVisible);
  }, [isVisible]);
  const handleClose = () => {
    setIsOpen(false);
    handleModal();
  };
  const handleChange = (e: any, setFieldValue: any) => {
    const text = e.target.value;
    const numericValue = text.replace(/[^0-9]/g, '');
    if (numericValue?.length <= 6) {
      setFieldValue('pincode', e.target.value);
      setFieldValue('city', '');
    }
    if (numericValue?.length === 6) {
      fetchStore(e.target.value, setFieldValue);
    }
  };
  const fetchStore = async (pin: string, setFieldValue: any) => {
    try {
      const res = await dispatch(getStoreLocation({ pin, isCity: true }));
      setFieldValue('city', res?.payload?.[0]?.city ?? '');
    } catch (error) {
      console.error('handleSubmit ~ error:', error);
    }
  };
  const setThankOpen = (e?: any) => {
    e && e?.preventDefault();
    isThankOpen && handleModal();
    setThankIsOpen(!isThankOpen);
  };
  const handleSubmit = async (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setLoading(true);
    setDisabled(true);
    try {
      setSubmitting(false);
      const response: any = await dispatch(addRequestcallback(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
        setThankOpen();
        resetForm();
      } else setErrMsg('Error in submitting data. Please try again.');
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };

  usePopStateHandlerforForms({
    active: isOpen,
    onClose: handleClose,
  });

  return (
    <>
      {/* modal contact form start */}
      <div className={styles.sidebar}>
        <WsSidebar
          isOpen={isOpen}
          onClose={handleClose}
          mainSideBarClass="filter-mobile-sidebar"
          title={'Join Us'}
        >
          {!isThankOpen ? (
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
              enableReinitialize
            >
              {({ setFieldValue, errors, touched }) => (
                <Form className={styles['contact-form-mobile']}>
                  <div className="wdRow">
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          type="text"
                          placeholder="Full Name*"
                          maxLength={100}
                          name="fullname"
                          id="fullname"
                          onChange={(e: any) => {
                            const text = e.target.value;
                            const str = text.replace(/[^a-zA-Z ]/g, '');
                            setFieldValue('fullname', str);
                          }}
                          className={`${styles['field__input']} ${errors.fullname && touched.fullname ? styles['text-error'] : ''}}`}
                        />
                        {errors.fullname && touched.fullname && (
                          <p className={styles.errorMsg}>
                            Please provide your name.
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          type="email"
                          id="email"
                          name="email"
                          placeholder="Email*"
                          maxLength={100}
                          className={`${styles['field__input']} ${errors.email && touched.email ? styles['text-error'] : ''}}`}
                        />
                        {errors.email && touched.email && (
                          <p className={styles.errorMsg}>
                            Please provide your valid email.
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          type="tel"
                          placeholder="Phone Number *"
                          name="mobile"
                          id="mobile"
                          onChange={(e: any) => {
                            const text = e.target.value;
                            const numericValue = text.replace(/[^0-9]/g, '');
                            setFieldValue('mobile', numericValue);
                          }}
                          className={`${styles['field__input']} ${errors.mobile && touched.mobile ? styles['text-error'] : ''}}`}
                        />
                        {errors.mobile && touched.mobile && (
                          <p className={styles.errorMsg}>
                            Please provide Phone Number.
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          type="number"
                          placeholder="Pin Code*"
                          maxLength={6}
                          id="pincode"
                          name="pincode"
                          onChange={(e: any) => handleChange(e, setFieldValue)}
                          className={`${styles['field__input']} ${errors.pincode && touched.pincode ? styles['text-error'] : ''}}`}
                        />
                        {errors.pincode && touched.pincode && (
                          <p className={styles.errorMsg}>{errors.pincode}</p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          type="text"
                          placeholder="City*"
                          name="city"
                          id="city"
                          className={`${styles['field__input']} ${errors.city && touched.city ? styles['text-error'] : ''}}`}
                        />
                        {errors.city && touched.city && (
                          <p className={styles.errorMsg}>please enter city</p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={`${styles['form-group']} chekcbox-group`}>
                        <div className={styles['checkbox-retail']}>
                          <p>Own a retail space?</p>
                          <div className={styles['check-option']}>
                            <label htmlFor="yes">
                              <input
                                type="radio"
                                id="yes"
                                name="chekc"
                                checked={checked}
                                onClick={() => setCheck(true)}
                              />
                              Yes
                            </label>
                            <label htmlFor="no">
                              <input
                                type="radio"
                                id="no"
                                name="chekc"
                                checked={!checked}
                                onClick={() => setCheck(false)}
                              />
                              No
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={`${styles['form-group']} chekcbox-group`}>
                        <div className={styles['checkbox-retail']}>
                          <p>Current occupation</p>
                          <div className={styles['check-option']}>
                            <label htmlFor="job">
                              <input
                                type="radio"
                                id="job"
                                name="job"
                                checked={checked1}
                                onClick={() => setCheck1(true)}
                              />
                              Job
                            </label>
                            <label htmlFor="business">
                              <input
                                type="radio"
                                id="business"
                                name="business"
                                checked={!checked1}
                                onClick={() => setCheck1(false)}
                              />
                              Business
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          as="textarea"
                          placeholder="Occupation Details (Max. 250 characters)"
                          name="occupation"
                          id="occupation"
                          maxLength={100}
                          className={`${styles['field__input']} ${errors.occupation && touched.occupation ? styles['text-error'] : ''}}`}
                        />
                        {errors.occupation && touched.occupation && (
                          <p className={styles.errorMsg}>
                            Please provide occupation correct details
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-group']}>
                        <Field
                          as="textarea"
                          placeholder="Share More Details Here (Max. 250 characters)"
                          name="job"
                          id="job"
                          maxLength={100}
                          className={`${styles['field__input']} ${errors.job && touched.job ? styles['text-error'] : ''}}`}
                        />
                        {errors.job && touched.job && (
                          <p className={styles.errorMsg}>
                            Please provide correct details
                          </p>
                        )}
                        {errMsg && <p className={styles.errorMsg}>{errMsg} </p>}
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['terms']}>
                        <p>
                          By continuing, I agree to the
                          <Link
                            href={`${process.env.NEXT_PUBLIC_BASE_URL}/terms-of-use`}
                          >
                            {' '}
                            Terms of Use{' '}
                          </Link>
                          &
                          <Link
                            href={`${process.env.NEXT_PUBLIC_BASE_URL}/security-and-privacy`}
                          >
                            {' '}
                            Privacy Policy{' '}
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="wdCol-12">
                      <div className={styles['form-btn']}>
                        <WsButton
                          type="submit"
                          isLoading={loading}
                          disabled={isDisabled}
                          className={styles['submit-btn']}
                        >
                          Submit Your Request
                        </WsButton>
                      </div>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <div className={styles['thanku-success-msg']}>
              <WsStaticImage
                alt="thankypo"
                src={'/images/footer/tick.gif'}
                height={70}
                width={70}
                className='mx-auto block'
              />
              <span>Thank you!</span>
              <p>for showing interest! We will get back to you shortly.</p>
              <Link href="/" onClick={setThankOpen}>
                Continue Shopping
              </Link>
            </div>
          )}
        </WsSidebar>
      </div>
      {/* modal contact form end */}
    </>
  );
};

export default CustomizeProductMobile;
