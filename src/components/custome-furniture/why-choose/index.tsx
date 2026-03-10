import React, { useEffect, useState } from 'react';
import * as yup from 'yup';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import { AppDispatch } from '@/store';
import styles from './style.module.scss';
import { furnitureExporters } from '@/store/features/crmSlice';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
import { email as testEmail, phoneRegex } from '@/utils/commonValidations';
import WsStaticImage from '@/components/common/WsStaticImage';
import { usePopStateHandlerforForms } from '@/hooks/useMobileFilter';
interface Props {
  isVisible: boolean;
  isModalOpen: boolean;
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
    .typeError('Please enter valid zip code.')
    .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
      return `${val}`.length == 6;
    }),
});
const WhyChoose: React.FC<Props> = ({
  handleModal,
  thankVisibility,
  isModalOpen,
  isVisible,
}) => {
  // search bar start
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [isThankOpen, setThankOpen] = useState(false);
  useEffect(() => {
    setIsOpen(isVisible);
  }, [isVisible]);
  useEffect(() => {
    setThankOpen(isModalOpen);
  }, [isModalOpen]);
  const handleClose = () => {
    setIsOpen(false);
    handleModal();
  };
  const handleOpen = (e?: any) => {
    e?.preventDefault();
    setIsOpen(true);
    handleModal();
  };
  const toggleModal = (e?: any) => {
    e?.preventDefault();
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
  // const setAgain = () => {};
  // search bar end
  usePopStateHandlerforForms({
    active: isOpen,
    onClose: handleClose,
  });
  return (
    <>
      <section className={styles['why-choose-section']}>
        <div className="container-1240">
          <div className={styles['section-title']}>
            <h2>
              Why Choose <span>WoodenStreet?</span>
            </h2>
            <p>
              Looking for your dream furniture? We make it easy to customise
              furniture of yourRead{' '}
              <Link href="/" className={styles['readmore']}>
                Read More...
              </Link>
               
            </p>
          </div>
          <div className={styles['Why-choose-details']}>
            <div className={styles['choose-card']}>
              <div className={styles['choose-card-icon']}>
                <WsStaticImage
                  src={'/images/custome-furniture/choose-icon1.svg'}
                  alt="Picture of the author"
                  width={100}
                  height={66}
                />
              </div>
              <div className={styles['choose-card-text']}>
                <h3>Manufacturer</h3>
                <p>
                  WoodenStreet offer a more controlled and personalized
                  experience with extensive customization options.
                </p>
              </div>
            </div>
            <div className={styles['choose-card']}>
              <div className={styles['choose-card-icon']}>
                <WsStaticImage
                  src={'/images/custome-furniture/choose-icon2.svg'}
                  alt="Picture of the author"
                  width={100}
                  height={66}
                />
              </div>
              <div className={styles['choose-card-text']}>
                <h3>Wholesaler</h3>
                <p>
                  The WoodenStreet model provides a more streamlined,
                  consistent, and customer-focused approach compared to the
                  market model.
                </p>
              </div>
            </div>
            <div className={styles['choose-card']}>
              <div className={styles['choose-card-icon']}>
                <WsStaticImage
                  src={'/images/custome-furniture/choose-icon3.svg'}
                  alt="Picture of the author"
                  width={100}
                  height={66}
                />
              </div>
              <div className={styles['choose-card-text']}>
                <h3>Retailer</h3>
                <p>
                  WoodenStreet a strong choice for retailers looking to offer
                  high-quality, customizable furniture with reliable service and
                  support.
                </p>
              </div>
            </div>
            <div className={styles['choose-card']}>
              <div className={styles['choose-card-icon']}>
                <WsStaticImage
                  src={'/images/custome-furniture/choose-icon4.svg'}
                  alt="Picture of the author"
                  width={100}
                  height={66}
                />
              </div>
              <div className={styles['choose-card-text']}>
                <h3>Customer</h3>
                <p>
                  WoodenStreet an attractive option for customers seeking
                  high-quality, customizable furniture with a reliable and
                  customer-focused experience.
                </p>
              </div>
            </div>
          </div>
          <div className={styles['bottom-btn']}>
            <a className={styles['customize-btn']} onClick={toggleModal}>
              Customize Now
            </a>
            <a className={styles['customize-btn-mobile']} onClick={handleOpen}>
              Customize Now
            </a>
          </div>
        </div>
      </section>

      {/* sidebar start */}
      <div className={styles.sidebar}>
        <WsSidebar
          isOpen={isOpen}
          onClose={handleClose}
          mainSideBarClass="filter-mobile-sidebar"
          title={'Ready To Start Your Project'}
        >
          <div className={styles['inner-form']}>
            <div className={styles['heading']}>
              <h2>Ready To Start Your Project</h2>
              <p>Fill Out the contact form below </p>
            </div>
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
                          placeholder="First Name*"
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
                            Please provide country.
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
                        {errMsg && <p className={styles.errorMsg}>{errMsg} </p>}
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
        </WsSidebar>
      </div>
      {isThankOpen && (
        <Thankyou handleModal={thankVisibility} mainClass="writeReviewmodal" />
      )}
    </>
  );
};

export default WhyChoose;
