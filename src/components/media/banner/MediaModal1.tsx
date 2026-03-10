import React, { useState } from 'react';
import Link from 'next/link';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { Field, Form, Formik } from 'formik';

import mediaStyle from './style.module.scss';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
import { email, phoneRegex } from '@/utils/commonValidations';

interface Props {
  handleModal: () => void;
}
const validationSchema = yup.object().shape({
  firstname: yup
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
  message: yup.string().trim().required(' '),
});
const initialValue = {
  firstname: '',
  email: '',
  phone: '',
  message: '',
  request_type: 'media_enquriy',
  SourceId: 70,
};
const MediaModal: React.FC<Props> = ({ handleModal }) => {
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState(initialValue);
  const handleSubmit = (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: {
      setSubmitting: (isSubmitting: boolean) => void;
      resetForm: () => void;
    }
  ) => {
    setLoading(true);
    try {
      resetForm();
      setSubmitting(false);
    } catch (error) {
      console.error('Account edit error', error);
    }

    setLoading(true);
    if (!loading) setInitialValues(initialValue);
  };
  return (
    <>
      <WsModal
        size="x-large"
        isOpen={true}
        onClose={handleModal}
        mainClass={'media-inquery'}
      >
        <div className={mediaStyle['inquery-flex']}>
          <article className={mediaStyle['desc']}>
            <div className={mediaStyle['title']}>
              <span>Media </span> Enquiries
            </div>
            <p>
              Are you a journalist and want to reach WoodenStreet media
              relations team? Write to us at
              <Link
                href="mailto:media@woodenstreet.com"
                className={mediaStyle['mail']}
              >
                {' '}
                media@woodenstreet.com{' '}
              </Link>
              . Don’t forget to include your contact information and deadline
              date. We’d love to connect with you!
            </p>
            <Link href="tel:+91-9314444747" className={mediaStyle['callto']}>
              Call - +91-9314444747
            </Link>
          </article>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ errors, touched, handleChange }) => (
              <Form
                encType="multipart/form-data"
                className={mediaStyle['from']}
              >
                <p>
                  Our team is happy to answer your media related enquiry. Fill
                  out the form and we’ll be in touch shortly.{' '}
                </p>
                <div className={mediaStyle['m-flex']}>
                  <label>Name*</label>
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
                    className={`${mediaStyle['field__input']} ${errors.firstname && touched.firstname ? mediaStyle['text-error'] : ''}`}
                  />
                  {errors.firstname && touched.firstname && (
                    <p className={mediaStyle['error-block']}>
                      Please provide valid name
                    </p>
                  )}
                </div>
                <div className={mediaStyle['m-flex']}>
                  <label>Email Address*</label>
                  <Field
                    type="text"
                    id="email"
                    name="email"
                    placeholder="yourname@mail.com"
                    className={`${mediaStyle['field__input']} ${errors.email && touched.email ? mediaStyle['text-error'] : ''}`}
                  />
                </div>
                {errors.email && touched.email && (
                  <p className={mediaStyle['error-block']}>
                    Please provide valid email
                  </p>
                )}
                <div className={mediaStyle['m-flex']}>
                  <label>Mobile Number*</label>
                  <Field
                    type="number"
                    maxLength={10}
                    id="phone"
                    name="phone"
                    placeholder="eg. 96*******4"
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const numericValue = text.replace(/[^0-9]/g, '');
                      handleChange('phone')(numericValue);
                    }}
                    className={`${mediaStyle['field__input']} ${errors.phone && touched.phone ? mediaStyle['text-error'] : ''}`}
                  />
                  {errors.phone && touched.phone && (
                    <p className={mediaStyle['error-block']}>
                      Please provide 10 digit mobile no.
                    </p>
                  )}
                </div>
                <div className={mediaStyle['m-flex']}>
                  <label>Message*</label>
                  <Field
                    as="textarea"
                    id="message"
                    name="message"
                    placeholder="Your message here"
                    className={`${mediaStyle['field__input']} ${errors.message && touched.message ? mediaStyle['text-error'] : ''}`}
                  />
                  {errors.message && touched.message && (
                    <p className={mediaStyle['error-block']}>
                      Please enter message
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  id="media-enquiry"
                  className={mediaStyle['btn']}
                >
                  Send Message
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </WsModal>
    </>
  );
};

export default MediaModal;
