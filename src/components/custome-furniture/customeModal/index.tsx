import React, { useEffect, useState } from 'react';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import { AppDispatch } from '@/store';
import moduleKitchenStyle from './style.module.scss';
import { supportForm } from '@/store/features/crmSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import { email as testEmail, phoneRegex } from '@/utils/commonValidations';
import WsStaticImage from '@/components/common/WsStaticImage';

interface BannerProps {
  modalVisible: boolean;
  handleModal: () => void;
  // data: React.ReactNode[];
}
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  city: '',
};

const validationSchema = yup.object().shape({
  fullname: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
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
});
const Banner: React.FC<BannerProps> = ({ modalVisible, handleModal }) => {
  //  ------ talk-designer modal start -------

  const [isVisible, setIsVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [init, setInit] = useState(initialValues);
  const dispatch = useDispatch<AppDispatch>();

  const toggleVisibility = (e?: any) => {
    e?.preventDefault();
    setIsVisible(!isVisible);
    setInit(initialValues);
    handleModal();
  };
  useEffect(() => {
    if (modalVisible) {
      setIsVisible(false);
      setInit(initialValues);
    } else setIsVisible(true);
  }, [modalVisible]);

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
      const response: any = await dispatch(supportForm(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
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
  //  ------ talk-designer modal end -------
  return (
    <>
      {/* ------ talk-designer modal start ------- */}
      <div
        className={`${moduleKitchenStyle.modalOverlay} ${isVisible ? moduleKitchenStyle.hide : moduleKitchenStyle.show}`}
      ></div>
      {!isVisible && (
        <div
          className={`${moduleKitchenStyle.talkDesignerModal} ${moduleKitchenStyle.show}`}
        >
          <div className={moduleKitchenStyle.talkDesignerModalInner}>
            <div className={` wdRow ${moduleKitchenStyle.modalRow}`}>
              <div
                className={` wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6 ${moduleKitchenStyle.modalCol} ${moduleKitchenStyle.modalColNone}`}
              >
                <div className={moduleKitchenStyle.modalImg}>
                  <WsStaticImage
                    src={'/images/module-kitchen/td-modal-banner-img.png'}
                    width={300}
                    height={300}
                    alt="td-modal-banner-img.png"
                  />
                </div>
              </div>
              <div
                className={` wdCol-lg-6 wdCol-md-6 wdCol-sm-12 wdCol-12 ${moduleKitchenStyle.modalCol}`}
              >
                <div className={moduleKitchenStyle.modalForm}>
                  <div className={moduleKitchenStyle.modalFormTitle}>
                    <h2>Talk to a Designer</h2>
                    <p>Get FREE consultation with our experts.</p>
                  </div>
                  <Formik
                    initialValues={init}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                  >
                    {({ errors, touched, setFieldValue }) => (
                      <Form>
                        <ul>
                          <li>
                            <Field
                              type="text"
                              placeholder="Full Name"
                              name="fullname"
                              id="fullname"
                              onChange={(e: any) => {
                                const text = e.target.value;
                                const str = text.replace(/[^a-zA-Z ]/g, '');
                                setFieldValue('fullname', str);
                              }}
                              className={`${moduleKitchenStyle['formControl']} ${errors.fullname && touched.fullname && moduleKitchenStyle['text-error']}`}
                            />
                            {errors.fullname && touched.fullname && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide your name.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              type="number"
                              placeholder="Phone No."
                              name="mobile"
                              onChange={(e: any) => {
                                const text = e.target.value;
                                const numericValue = text.replace(
                                  /[^0-9]/g,
                                  ''
                                );
                                setFieldValue('mobile', numericValue);
                              }}
                              className={`${moduleKitchenStyle['formControl']} ${errors.mobile && touched.mobile && moduleKitchenStyle['text-error']}`}
                              id="mobile"
                            />
                            {errors.mobile && touched.mobile && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide 10 digit mobile no.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              autoComplete=""
                              type="email"
                              id="email"
                              name="email"
                              placeholder="Email Id"
                              className={`${moduleKitchenStyle['formControl']} ${errors.email && touched.email && moduleKitchenStyle['text-error']}`}
                            />
                            {errors.email && touched.email && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide your valid email.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              type="text"
                              placeholder="City Name"
                              name="city"
                              id="city"
                              className={`${moduleKitchenStyle['formControl']} ${errors.city && touched.city && moduleKitchenStyle['text-error']}`}
                            />
                            {errors.city && touched.city && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide city name
                              </p>
                            )}
                            {errMsg && (
                              <p className={moduleKitchenStyle['error-block']}>
                                {errMsg}
                              </p>
                            )}
                          </li>
                        </ul>

                        <div className={moduleKitchenStyle.FormBtn}>
                          <WsButton
                            id="google_event"
                            className="btn btn-primary"
                            type="submit"
                            isLoading={loading}
                            disabled={isDisabled}
                          >
                            Book Free Consultation
                          </WsButton>
                        </div>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
          <div
            className={moduleKitchenStyle.closeIcn}
            onClick={toggleVisibility}
          >
            <WsStaticImage
              src={'/images/module-kitchen/modal-close-icn.svg'}
              width={24}
              height={24}
              alt="modal-close-icn.svg"
            />
          </div>
        </div>
      )}
      {/* ------ talk-designer modal end ------- */}
    </>
  );
};

export default Banner;
