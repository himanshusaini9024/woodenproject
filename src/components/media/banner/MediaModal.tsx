import React, { useState } from 'react';
import Link from 'next/link';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import mediaStyle from './style.module.scss';
import { email, phoneRegex } from '@/utils/commonValidations';
import { addRequestcallback } from '@/store/features/crmSlice';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  handleModal: () => void;
  setThankVisibility: () => void;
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
const MediaModal: React.FC<Props> = ({ handleModal, setThankVisibility }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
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
    try {
      setLoading(true);
      setDisabled(true);
      dispatch(addRequestcallback(formData));
      resetForm();
      setThankVisibility();
      setSubmitting(false);
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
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
        <div className={mediaStyle['media-inquiry-modal']}>
          {/* <Link href="#" className={mediaStyle['close-icon']}><WsStaticImage src="/images/media/enquiry/close.svg"alt="Close"width={24}height={24}/></Link> */}
          <div className={mediaStyle['media-inquiry-main']}>
            <div className={mediaStyle['media-inquiry-content']}>
              <h2>Media Enquiries</h2>
              <p className={mediaStyle['text-content']}>
                Are you a journalist and want to reach WoodenStreet media
                relations team? Write to us at&nbsp;
                <Link href="mailto:media@woodenstreet.com">
                  media@woodenstreet.com
                </Link>
                . Don’t forget to include your contact information and deadline
                date. We’d love to connect with you!
              </p>
              <p className={mediaStyle['for-call']}>Call: +91-9314444747</p>
            </div>
            <div className={mediaStyle['media-inquiry-form']}>
              <p className={mediaStyle['form-dec']}>
                Our team is happy to answer your media-related enquiry. Fill out
                the form and we’ll be in touch shortly.
              </p>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
              >
                {({ errors, touched, handleChange }) => (
                  <Form
                    encType="multipart/form-data"
                    className={mediaStyle['media-form']}
                  >
                    <div className={mediaStyle['input-group']}>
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
                        className={`${mediaStyle['form-control']} ${errors.firstname && touched.firstname ? mediaStyle['text-error'] : ''}`}
                      />
                      {errors.firstname && touched.firstname && (
                        <p className={mediaStyle['error-block']}>
                          Please provide valid name
                        </p>
                      )}
                    </div>
                    <div className={mediaStyle['input-group']}>
                      <Field
                        type="text"
                        id="email"
                        name="email"
                        placeholder="yourname@mail.com"
                        className={`${mediaStyle['form-control']} ${errors.email && touched.email ? mediaStyle['text-error'] : ''}`}
                      />
                      {errors.email && touched.email && (
                        <p className={mediaStyle['error-block']}>
                          Please provide valid email
                        </p>
                      )}
                    </div>
                    <div className={mediaStyle['input-group']}>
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
                        className={`${mediaStyle['form-control']} ${errors.phone && touched.phone ? mediaStyle['text-error'] : ''}`}
                      />
                      {errors.phone && touched.phone && (
                        <p className={mediaStyle['error-block']}>
                          Please provide 10 digit mobile no.
                        </p>
                      )}
                    </div>
                    <div className={mediaStyle['input-group']}>
                      <Field
                        as="textarea"
                        id="notes"
                        name="notes"
                        placeholder="Your message here"
                        className={`${mediaStyle['form-control']} ${errors.notes && touched.notes ? mediaStyle['text-error'] : ''}`}
                      />
                      {errors.notes && touched.notes && (
                        <p className={mediaStyle['error-block']}>
                          Please enter message
                        </p>
                      )}
                    </div>
                    <WsButton
                      type="submit"
                      id="media-enquiry"
                      isLoading={loading}
                      disabled={isDisabled}
                      className={mediaStyle['send-btn']}
                    >
                      Send Message
                    </WsButton>
                  </Form>
                )}
              </Formik>
              {/* <div className={mediaStyle['other-login']}><div className={mediaStyle['sub-div']}><p>OR Continue With</p><div className={mediaStyle['other-logi-img']}>
                    <WsStaticImage src="/images/media/enquiry/google.svg"alt="Google"width={24}height={24}/>
                    <WsStaticImage src="/images/media/enquiry/facebook.svg"alt="Facebook"width={24}height={24}/></div></div></div> */}
            </div>
          </div>
        </div>
      </WsModal>
    </>
  );
};

export default MediaModal;
