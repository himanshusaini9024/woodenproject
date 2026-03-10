import React, { useState, useRef, useEffect } from 'react';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import { AppDispatch } from '@/store';
import styles from '../furniture-ex-form/style.module.scss';
import { furnitureExporters } from '@/store/features/crmSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { email as testEmail, phoneRegex } from '@/utils/commonValidations';
import WsStaticImage from '@/components/common/WsStaticImage';
import Thankyou from '@/components/common/thankyou';

interface Props {
  // Define the props for your component here
}
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  country: '',
  city: '',
  pincode: '',
  notes: '',
  captcha: '',
  sourceId: 50,
};

const validationSchema = yup.object().shape({
  fullname: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  country: yup.string().trim().required(' '),
  notes: yup.string().trim().required(' '),
  city: yup.string().trim().required(' '),
  captcha: yup.string().trim().required(' '),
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
const FurniturExForm: React.FC<Props> = () => {
  const canvasRef: any = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [captchaErr, setCaptchaErr] = useState('');
  const [captchaText, setCaptchaText] = useState('');
  const [isShowThank, setShowThank] = useState(false);
  useEffect(() => {
    const canvas: any = canvasRef.current;
    const ctx: any = canvas?.getContext('2d');
    initializeCaptcha(ctx);
  }, []);

  const generateRandomChar = (min: number, max: number) =>
    String.fromCharCode(Math.floor(Math.random() * (max - min + 1) + min));

  const generateCaptchaText = () => {
    let captcha = '';
    for (let i = 0; i < 3; i++) {
      //   captcha += generateRandomChar(65, 90);
      captcha += generateRandomChar(97, 122);
      captcha += generateRandomChar(48, 57);
    }
    return captcha
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  };

  const drawCaptchaOnCanvas = (ctx: any, captcha: any) => {
    ctx?.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const textColors: any = ['rgb(0,0,0)'];
    const letterSpace: any = 150 / captcha.length;
    for (let i = 0; i < captcha.length; i++) {
      const xInitialSpace = 5;
      if (ctx) {
        ctx.font = '35px Roboto Mono';
        ctx.fillStyle = textColors[Math.floor(Math.random() * 2)];
        ctx.fillText(captcha[i], xInitialSpace + i * letterSpace, 40, 100);
      }
    }
  };

  const initializeCaptcha = (ctx: any) => {
    setUserInput('');
    const newCaptcha: any = generateCaptchaText();
    setCaptchaText(newCaptcha);
    drawCaptchaOnCanvas(ctx, newCaptcha);
  };

  const handleUserInputChange = (e: any, setFieldValue: any) => {
    setCaptchaErr('');
    setUserInput(e.target.value);
    setFieldValue('captcha', e.target.value);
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
      // if (userInput?.trim() === '') setCaptchaErr('please enter captcha');else
      if (userInput === captchaText) {
        setSubmitting(false);
        const response: any = await dispatch(furnitureExporters(formData));
        if (response?.payload?.code === 200 || response?.code === 200) {
          resetForm();
          setShowThank(true);
          setTimeout(() => {
            setShowThank(false);
          }, 3000);
        } else setErrMsg('Error in submitting data. Please try again.');
      } else {
        setCaptchaErr('please provide correct captcha');
        // const canvas: any = canvasRef.current;
        // const ctx: any = canvas.getContext('2d');
        // initializeCaptcha(ctx);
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
    <section className={styles.furniturExFormSection}>
      <div className={styles.container}>
        <div className={styles.furniExInner}>
          <div className="wdRow">
            <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
             
              <div className={styles.furniExForm}>
                <div className={styles.formWrp}>
                  <div className={styles.formHeader}>
                    <h2>
                      Describe Your <strong>Requirements</strong>
                    </h2>
                  </div>
                  <div className={styles.formBody}>
                    <Formik
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={handleSubmit}
                      enableReinitialize
                    >
                      {({ setFieldValue, errors, touched }) => (
                        <Form className={styles.formFeildWrp}>
                          <div className={styles.formFeild}>
                            <Field
                              placeholder="Name *"
                              name="fullname"
                              id="fullname"
                              className={
                                errors.fullname && touched.fullname
                                  ? styles['text-error']
                                  : ''
                              }
                              onChange={(e: any) => {
                                const text = e.target.value;
                                const str = text.replace(/[^a-zA-Z ]/g, '');
                                setFieldValue('fullname', str);
                              }}
                            />
                            {errors.fullname && touched.fullname && (
                              <p className={styles.errorMsg}>
                                Please provide your name.
                              </p>
                            )}
                          </div>
                          <div className={styles.formFeild}>
                            <Field
                              autoComplete=""
                              type="email"
                              id="email"
                              name="email"
                              placeholder="Email *"
                              className={
                                errors.email && touched.email
                                  ? styles['text-error']
                                  : ''
                              }
                            />
                            {errors.email && touched.email && (
                              <p className={styles.errorMsg}>
                                Please provide your valid email.
                              </p>
                            )}
                          </div>
                          <div className={styles.formFeild}>
                            <Field
                              id="mobile"
                              name="mobile"
                              type="tel"
                              placeholder="Phone Number *"
                              className={
                                errors.mobile && touched.mobile
                                  ? styles['text-error']
                                  : ''
                              }
                              onChange={(e: any) => {
                                const text = e.target.value;
                                const numericValue = text.replace(
                                  /[^0-9]/g,
                                  ''
                                );
                                setFieldValue('mobile', numericValue);
                              }}
                            />
                            {errors.mobile && touched.mobile && (
                              <p className={styles.errorMsg}>
                                Please provide your valid phone number.
                              </p>
                            )}
                          </div>
                          <div className={styles.formFeild}>
                            <Field
                              placeholder="country *"
                              name="country"
                              id="country"
                              className={
                                errors.country && touched.country
                                  ? styles['text-error']
                                  : ''
                              }
                            />
                            {errors.country && touched.country && (
                              <p className={styles.errorMsg}>
                                Please provide country.
                              </p>
                            )}
                          </div>
                          <div className={styles.formFeild}>
                            <Field
                              type="number"
                              maxLength={6}
                              id="pincode"
                              name="pincode"
                              placeholder="Postcode"
                              onChange={(e: any) =>
                                handleChange(e, setFieldValue)
                              }
                            />
                            {errors.pincode && touched.pincode && (
                              <p className={styles.errorMsg}>
                                {errors.pincode}
                              </p>
                            )}
                          </div>
                          <div className={styles.formFeild}>
                            <Field placeholder="City *" name="city" id="city" />
                            {errors.city && touched.city && (
                              <p className={styles.errorMsg}>
                                please enter city
                              </p>
                            )}
                          </div>
                          <div
                            className={`${styles.formFeild} ${styles.textarea}`}
                          >
                            <Field
                              as="textarea"
                              placeholder="Describe your buying requirements"
                              id="notes"
                              name="notes"
                              className={
                                errors.notes && touched.notes
                                  ? styles['text-error']
                                  : ''
                              }
                            />
                            {errors.notes && touched.notes && (
                              <p className={styles.errorMsg}>
                                please enter message
                              </p>
                            )}
                          </div>
                          <div
                            className={`${styles.formFeild} ${styles.captca}`}
                          >
                            <Field
                              name="captcha"
                              id="captcha"
                              placeholder="Enter the text in the image"
                              className={
                                captchaErr !== '' ||
                                (errors.captcha && touched.captcha)
                                  ? styles['text-error']
                                  : ''
                              }
                              onChange={(e: any) =>
                                handleUserInputChange(e, setFieldValue)
                              }
                            />
                            <canvas ref={canvasRef} width="200" height="70" />
                            {/*<WsStaticImage src="/images/furniture-export/captca-image.jpg"width={150}height={50}alt="Picture of the author"/>*/}
                            <button
                              onClick={() => {
                                setCaptchaErr('');
                                setFieldValue('captcha', '');
                                initializeCaptcha(
                                  canvasRef.current.getContext('2d')
                                );
                              }}
                            >
                              <WsStaticImage
                                src={'/images/furniture-export/reload.png'}
                                width={50}
                                height={50}
                                alt="Reload"
                              />
                            </button>
                          </div>
                          <div
                            className={`${styles.formFeild} ${styles.inquireBtn}`}
                          >
                            <WsButton
                              type="submit"
                              isLoading={loading}
                              disabled={disabled}
                              className={styles.inquireBtnInput}
                            >
                              Inquire Now
                            </WsButton>
                          </div>
                          <div>
                            {captchaErr !== '' && (
                              <p className={styles.errorMsg}>{captchaErr}</p>
                            )}
                            {errMsg !== '' && (
                              <p className={styles.errorMsg}>{errMsg}</p>
                            )}
                          </div>
                        </Form>
                      )}
                    </Formik>
                  </div>
                  <div className={styles.formBody}></div>
                  <div className={styles.formFooter}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isShowThank && (
        <Thankyou handleModal={()=>setShowThank(true)} mainClass="writeReviewmodal" />
      )}
    </section>
  );
};

export default FurniturExForm;
