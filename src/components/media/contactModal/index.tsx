import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { addRequestcallback } from '@/store/features/crmSlice';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  isVisible: boolean;
  handleModal: () => void;
}
const validationSchema = yup.object().shape({
  firstname: yup
    .string()
    .trim()
    .required(' ')
    .matches(/^[a-zA-Z. ]+$/, ' '),
  email: yup.string().trim().required(' ').matches(testEmail, 'Invalid email'),
  phone: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, ' ')
    .test('len', ' ', (val: any) => {
      return val?.length === 10;
    }),
  notes: yup.string().trim().required(' '),
});
const initialValue = {
  firstname: '',
  email: '',
  phone: '',
  notes: '',
  requestType: 'media_enquriy',
  type: 'media_enquriy',
  sourceId: 70,
};
const CustomizeProductMobile: React.FC<Props> = ({
  isVisible,
  handleModal,
}) => {
  const [errMsg, setErrMsg] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [isThankOpen, setThankIsOpen] = useState(false);
  useEffect(() => {
    setIsOpen(isVisible);
  }, [isVisible]);
  const handleClose = () => {
    setIsOpen(false);
    handleModal();
  };
  const setThankOpen = (e?: any) => {
    e && e?.preventDefault();
    setThankIsOpen(!isThankOpen);
    isThankOpen && handleModal();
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

      if (response?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', formData.phone, {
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
      {/* modal contact form start */}
      <div className={styles.sidebar}>
        <WsSidebar
          isOpen={isOpen}
          onClose={handleClose}
          mainSideBarClass="filter-mobile-sidebar"
          title={'Back'}
        >
          {!isThankOpen ? (
            <Formik
              initialValues={initialValue}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
              enableReinitialize
            >
              {({ errors, touched, handleChange }) => (
                <Form
                  encType="multipart/form-data"
                  className={styles['contact-form-mobile']}
                >
                  <p>
                    Our team is happy to answer your media related enquiry. Fill
                    out the form and we’ll be in touch shortly.{' '}
                  </p>
                  <div className={styles['form-group']}>
                    <Field
                      type="text"
                      id="firstname"
                      name="firstname"
                      placeholder="Full name"
                      onChange={(e: any) => {
                        const text = e.target.value;
                        const str = text.replace(/[^a-zA-Z ]/g, '');
                        handleChange('firstname')(str);
                      }}
                      className={`${styles['field__input']} ${errors.firstname && touched.firstname ? styles['text-error'] : ''}`}
                    />
                    {errors.firstname && touched.firstname && (
                      <p className={styles.errorMsg}>
                        Please provide valid name
                      </p>
                    )}
                  </div>
                  <div className={styles['form-group']}>
                    <Field
                      type="text"
                      id="email"
                      name="email"
                      placeholder="yourname@mail.com"
                      className={`${styles['field__input']} ${errors.email && touched.email ? styles['text-error'] : ''}`}
                    />
                    {errors.email && touched.email && (
                      <p className={styles.errorMsg}>
                        Please provide valid email
                      </p>
                    )}
                  </div>
                  <div className={styles['form-group']}>
                    <Field
                      type="text"
                      maxLength={10}
                      id="phone"
                      name="phone"
                      placeholder="eg. 96*******4"
                      onChange={(e: any) => {
                        const text = e.target.value;
                        const numericValue = text.replace(/[^0-9]/g, '');
                        handleChange('phone')(numericValue);
                      }}
                      className={`${styles['field__input']} ${errors.phone && touched.phone ? styles['text-error'] : ''}`}
                    />
                    {errors.phone && touched.phone && (
                      <p className={styles.errorMsg}>
                        Please provide 10 digit mobile no.
                      </p>
                    )}
                  </div>
                  <div className={styles['form-group']}>
                    <Field
                      as="textarea"
                      id="notes"
                      name="notes"
                      placeholder="Your message here"
                      className={`${styles['field__input']} ${errors.notes && touched.notes ? styles['text-error'] : ''}`}
                    />
                    {errors.notes && touched.notes && (
                      <p className={styles.errorMsg}>Please enter message</p>
                    )}
                    {errMsg && <p className={styles.errorMsg}>{errMsg} </p>}
                  </div>
                  <div className={styles['form-btn']}>
                    <WsButton
                      type="submit"
                      id="media-enquiry"
                      isLoading={loading}
                      disabled={isDisabled}
                      className={styles['send-btn']}
                    >
                      Send Message
                    </WsButton>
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
                Close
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
