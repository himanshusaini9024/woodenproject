import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import CustomLink from '@/components/CustomLink';
import { AppDispatch } from '@/store';
import { addRequestcallback } from '@/store/features/crmSlice';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  handleModal: () => void;
  setThankOpen: () => void;
  // data: React.ReactNode[];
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
  fullname: yup.string().trim().required(' '), // .matches(fullNameRegex, 'Invalid email')
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  // notes: yup.string().trim().required(' '),
  pincode: yup
    .string()
    .trim()
    .label('Pincode')
    .required('')
    .typeError('Please enter valid zip code.')
    .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
      return `${val}`.length == 6;
    }),
  job: yup.string().trim().required(' '),
  city: yup.string().trim().required(' '),
  occupation: yup.string().trim().required(' '),
  mobile: yup
    .string()
    .trim()
    .required('')
    .label('Phone number')
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
});
const Banner: React.FC<Props> = ({ handleModal, setThankOpen }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [checked, toggleChecked] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [checked1, toggleChecked1] = useState(false);
  const setCheck = (type: boolean) => toggleChecked(type);
  const setCheck1 = (type: boolean) => toggleChecked1(type);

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
        resetForm();
        setThankOpen();
      } else setErrMsg('Error in submitting data. Please try again.');

      if (response?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', formData.mobile, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };

  return (
    <>
      <section className={styles['franchise-banner']}>
        <div className="container-1200">
          <div className={styles['franchise-content']}>
            <div className="wdRow wdg-3">
              <div className="wdCol-lg-7 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <div className={styles['banner-content']}>
                  <span className={styles.win}>Partner to WIN</span>
                  <h1>
                    Become a <span>Franchisee </span> <br />
                    at Woodenstreet
                  </h1>
                  <p>
                    Indian Furniture market will reach $80 Billion in 2025 from
                    current $35 Billion 90% of the market is unorganized.
                  </p>
                  <div className={styles['bottom-hr']}>
                    <hr />
                  </div>
                  <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}/register`}
                    onClick={handleModal}
                    className={`${styles['register-btn']} btn-primary`}
                  >
                    Register Now
                  </CustomLink>
                </div>
              </div>
              <div
                className={`${styles['banner-col']} wdCol-lg-5 wdCol-md-6 wdCol-sm-6 wdCol-12`}
              >
                <div className={styles['banner-form']}>
                  <div className={styles['become-franchise-main']}>
                    <div className={styles['become-franchise-header']}>
                      <h3>Become a Franchisee</h3>
                      <p>Please fill in the following details</p>
                    </div>
                    <div className={styles['become-franchise-form']}>
                      <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                        enableReinitialize
                      >
                        {({ setFieldValue, errors, touched }) => (
                          <Form className={styles['form']}>
                            <div className="wdRow wdgx-3">
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    type="text"
                                    placeholder="Full Name*"
                                    maxLength={100}
                                    name="fullname"
                                    id="fullname"
                                    onChange={(e: any) => {
                                      const text = e.target.value;
                                      const str = text.replace(
                                        /[^a-zA-Z ]/g,
                                        ''
                                      );
                                      setFieldValue('fullname', str);
                                    }}
                                    className={`${styles['input-field']} ${errors.fullname && touched.fullname ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.fullname && touched.fullname && (
                                    <p className={styles['error-block']}>
                                      Please provide your name.
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Email*"
                                    maxLength={100}
                                    className={`${styles['input-field']} ${errors.email && touched.email ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.email && touched.email && (
                                    <p className={styles['error-block']}>
                                      Please provide your valid email.
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    type="tel"
                                    placeholder="Phone Number *"
                                    name="mobile"
                                    id="mobile"
                                    onChange={(e: any) => {
                                      const text = e.target.value;
                                      const numericValue = text.replace(
                                        /[^0-9]/g,
                                        ''
                                      );
                                      setFieldValue('mobile', numericValue);
                                    }}
                                    className={`${styles['input-field']} ${errors.mobile && touched.mobile ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.mobile && touched.mobile && (
                                    <p className={styles['error-block']}>
                                      {errors.mobile}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    type="number"
                                    placeholder="Pin Code*"
                                    maxLength={6}
                                    id="pincode"
                                    name="pincode"
                                    onChange={(e: any) =>
                                      handleChange(e, setFieldValue)
                                    }
                                    className={`${styles['input-field']} ${errors.pincode && touched.pincode ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.pincode && touched.pincode && (
                                    <p className={styles['error-block']}>
                                      {errors.pincode}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    type="text"
                                    placeholder="City*"
                                    name="city"
                                    id="city"
                                    className={`${styles['input-field']} ${errors.city && touched.city ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.city && touched.city && (
                                    <p className={styles['error-block']}>
                                      please enter city
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div
                                  className={`${styles['input-group']} chekcbox-group`}
                                >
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
                              {checked && (
                                <div className="wdCol-12">
                                  <div className={styles['input-group']}>
                                    <Field
                                      as="textarea"
                                      placeholder="Retail space carpet area (Sq Ft)"
                                      name="retail"
                                      id="retail"
                                      maxLength={100}
                                      className={styles['input-field']}
                                    />
                                  </div>
                                </div>
                              )}
                              <div className="wdCol-12">
                                <div
                                  className={`${styles['input-group']} chekcbox-group`}
                                >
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
                                <div className={styles['input-group']}>
                                  <Field
                                    as="textarea"
                                    placeholder="Occupation Details (Max. 250 characters)"
                                    name="occupation"
                                    id="occupation"
                                    maxLength={100}
                                    className={`${styles['input-field']} ${errors.occupation && touched.occupation ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.occupation && touched.occupation && (
                                    <p className={styles['error-block']}>
                                      Please provide occupation correct details
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['input-group']}>
                                  <Field
                                    as="textarea"
                                    placeholder="Share More Details Here (Max. 250 characters)"
                                    name="job"
                                    id="job"
                                    maxLength={100}
                                    className={`${styles['input-field']} ${errors.job && touched.job ? styles['text-error'] : ''}}`}
                                  />
                                  {errors.job && touched.job && (
                                    <p className={styles['error-block']}>
                                      Please provide correct details
                                    </p>
                                  )}
                                  {errMsg && (
                                    <p className={styles['error-block']}>
                                      {errMsg}{' '}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['terms']}>
                                  <p>
                                    By continuing, I agree to the
                                    <CustomLink
                                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/security-and-privacy`}
                                    >
                                      {' '}
                                      Privacy Policy{' '}
                                    </CustomLink>
                                    &
                                    <CustomLink
                                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/terms-of-use`}
                                    >
                                      {' '}
                                      Terms of Use{' '}
                                    </CustomLink>
                                  </p>
                                </div>
                              </div>
                              <div className="wdCol-12">
                                <div className={styles['btn-group']}>
                                  <WsButton
                                    type="submit"
                                    isLoading={loading}
                                    disabled={isDisabled}
                                    className={`${styles['submit-btn']} btn-primary`}
                                  >
                                    Submit
                                  </WsButton>
                                  {errMsg && (
                                    <p className={styles['error-block']}>
                                      {errMsg}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Form>
                        )}
                      </Formik>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
