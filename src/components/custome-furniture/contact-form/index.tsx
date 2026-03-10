import React, { useState } from 'react';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import { AppDispatch } from '@/store';
import styles from './style.module.scss';
import { furnitureExporters } from '@/store/features/crmSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { email as testEmail, phoneRegex } from '@/utils/commonValidations';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  isVisible?: boolean;
  handleModal: () => void;
  thankVisibility: () => void;
}
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  city: '',
  pincode: '',
  notes: '',
};

const validationSchema = yup.object().shape({
  fullname: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  notes: yup.string().trim().required(' '),
  city: yup.string().trim().required(' '),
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
    .typeError('Please enter valid pin code.')
    .test('len', 'Pin Code Must be exactly 6 characters', (val: any) => {
      return `${val}`.length == 6;
    }),
});
const ContactForm: React.FC<Props> = ({ thankVisibility }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const handlePinChange = (e: any, setFieldValue: any) => {
    const text = e.target.value;
    const pin = text.replace(/[^0-9]/g, '');
    if (pin?.length <= 6) {
      setFieldValue('pincode', pin);
      setFieldValue('city', '');
    }
    if (pin?.length === 6) fetchStore(pin, setFieldValue);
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
      const response: any = await dispatch(furnitureExporters(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
        resetForm();
        thankVisibility();
      } else setErrMsg('Error in submitting data. Please try again.');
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
      <section className={styles['section-contact']} id="click-contact">
        <div className="container-1240">
          <div className={styles['contact-form']}>
            <div className="wdRow">
              <div className="wdCol-lg-6 wdCol-md-6">
                <div className={styles['contact-form-details']}>
                  <div className={styles['form-title']}>
                    <h2>Ready To Start Your Project</h2>
                    <p>Fill Out the contact form below </p>
                  </div>
                  <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                  >
                    {({ setFieldValue, errors, touched, handleChange }) => (
                      <Form>
                        <div className="wdRow">
                          <div className="wdCol-12 wdCol-12">
                            <div className={styles['form-group']}>
                              <Field
                                type="text"
                                placeholder="Full Name*"
                                maxLength={100}
                                name="fullname"
                                id="fullname"
                                className={`${styles['field__input']} ${errors.fullname && touched.fullname ? styles['text-error'] : ''}}`}
                                onChange={(e: any) => {
                                  const text = e.target.value;
                                  const sv = text.replace(/[^a-zA-Z ]/g, '');
                                  handleChange('fullname')(sv);
                                }}
                              />
                              {errors.fullname && touched.fullname && (
                                <p className={styles.errorMsg}>
                                  Please provide your name.
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="wdCol-12 wdCol-12">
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
                          <div className="wdCol-12 wdCol-12 ">
                            <div className={styles['form-group']}>
                              <Field
                                type="tel"
                                placeholder="Phone Number *"
                                name="mobile"
                                id="mobile"
                                onChange={(e: any) => {
                                  const text = e.target.value;
                                  const mb = text.replace(/[^0-9]/g, '');
                                  mb.length < 11 && handleChange('mobile')(mb);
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
                          <div className="wdCol-6 wdCol-md-12 wdCol-lg-6">
                            <div className={styles['form-group']}>
                              <Field
                                type="number"
                                placeholder="Pin Code*"
                                maxLength={6}
                                id="pincode"
                                name="pincode"
                                onChange={(e: any) =>
                                  handlePinChange(e, setFieldValue)
                                }
                                className={`${styles['field__input']} ${errors.pincode && touched.pincode ? styles['text-error'] : ''}}`}
                              />
                              {errors.pincode && touched.pincode && (
                                <p className={styles.errorMsg}>
                                  {errors.pincode}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="wdCol-6 wdCol-md-12 wdCol-lg-6">
                            <div className={styles['form-group']}>
                              <Field
                                type="text"
                                placeholder="City*"
                                name="city"
                                id="city"
                                className={`${styles['field__input']} ${errors.city && touched.city ? styles['text-error'] : ''}}`}
                              />
                              {errors.city && touched.city && (
                                <p className={styles.errorMsg}>
                                  please enter city
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="wdCol-12 wdCol-12">
                            <div className={styles['form-group']}>
                              <Field
                                as="textarea"
                                placeholder="Description"
                                name="notes"
                                id="notes"
                                maxLength={100}
                                className={`${styles['field__input']} ${errors.fullname && touched.fullname ? styles['text-error'] : ''}}`}
                              />
                              {errors.notes && touched.notes && (
                                <p className={styles.errorMsg}>
                                  please enter message
                                </p>
                              )}
                              {errMsg && (
                                <p className={styles.errorMsg}>{errMsg} </p>
                              )}
                            </div>
                          </div>
                          <div className="wdCol-12">
                            <div className={styles['form-btn']}>
                              <WsButton
                                type="submit"
                                isLoading={loading}
                                disabled={disabled}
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
                </div>
              </div>
              <div className="wdCol-lg-6 wdCol-md-6">
                <div className={styles['contact-right-img']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/contact-right-img2.png'}
                    alt="custome-furniture"
                    width={484}
                    height={562}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactForm;
