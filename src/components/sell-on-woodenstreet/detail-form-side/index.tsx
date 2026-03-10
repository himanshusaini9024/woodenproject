import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { sellOnWoodenstreet } from '@/store/features/crmSlice';
import { setCookie } from 'cookies-next';
import BusinessDetailsForm from './Business-details';
import PersonalDetailsForm from './Personal-details';
import styles from './style.module.scss';
import { PersonalDetails, businessDetails } from './validation';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

interface Props {
  handleSave: () => void;
  handleCloseModal: () => void;
}
const initialValues = {
  firstname: '',
  lastname: '',
  email: '',
  mobile: '',
  company: '',
  companytype: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  captcha: '',
  gst: '',
  categories: [],
};

const validationSchema = yup.object().shape({
  ...businessDetails.fields,
  ...PersonalDetails.fields,
});

const DetailForm: React.FC<Props> = ({ handleCloseModal, handleSave }) => {
  const dispatch = useDispatch<AppDispatch>();
  const canvasRef: any = useRef(null);
  const [errMsg, setErrMsg] = useState('');
  const [isOpen, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [captchaErr, setCaptchaErr] = useState('');
  const [captchaText, setCaptchaText] = useState('');

  useEffect(() => {
    setOpen(true);
    const timeout = setTimeout(() => {
      const canvas: any = canvasRef.current;
      const ctx: any = canvas?.getContext('2d');
      if (ctx) initializeCaptcha(ctx);
    }, 300);

    return () => clearTimeout(timeout);
  }, []);

  const initializeCaptcha = (ctx: any) => {
    if (!ctx) return;
    setUserInput('');
    const newCaptcha: any = generateCaptchaText();
    setCaptchaText(newCaptcha);
    drawCaptchaOnCanvas(ctx, newCaptcha);
  };

  const generateCaptchaText = () =>
    Array.from({ length: 6 }, (_, i) =>
      i % 2 === 0 ? generateRandomChar(97, 122) : generateRandomChar(48, 57)
    ).join('');

  const generateRandomChar = (min: number, max: number) =>
    String.fromCharCode(Math.floor(Math.random() * (max - min + 1) + min));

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

  const handleUserInputChange = (e: any, setFieldValue: any) => {
    setCaptchaErr('');
    setUserInput(e.target.value);
    setFieldValue('captcha', e.target.value);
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
      if (userInput?.trim() === '') setCaptchaErr('please enter captcha');
      else if (userInput === captchaText) {
        setSubmitting(false);
        const response: any = await dispatch(sellOnWoodenstreet(formData));
        if (response?.payload?.code === 200 || response?.code === 200) {
          resetForm();
          setOpen(false);
          handleSave();
          const checkboxs: any = document.getElementsByClassName('checkbox');
          for (let i = 0; i < checkboxs.length; i++) {
            checkboxs[i].checked = false;
          }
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
      } else {
        setCaptchaErr('please provide correct captcha');
      }
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 5000);
  };

  return (
    <div className={styles['detail-form-section']}>
      <WsSidebar
        isOpen={isOpen}
        title="Start Selling"
        onClose={handleCloseModal}
      >
        <div className={styles['form-main']}>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ setFieldValue, errors, touched }) => (
              <Form className={styles['form-detail']}>
                <BusinessDetailsForm
                  setFieldValue={setFieldValue}
                  errors={errors}
                  touched={touched}
                />

                <PersonalDetailsForm
                  errors={errors}
                  touched={touched}
                  setFieldValue={setFieldValue}
                />

                <div className={styles['submit-box']}>
                  <div
                    className={`${styles['input-group']} ${styles.formFeild} ${styles.captca}`}
                  >
                    <Field
                      type="text"
                      name="captcha"
                      id="captcha"
                      placeholder="Enter the text in the image"
                      onChange={(e: any) =>
                        handleUserInputChange(e, setFieldValue)
                      }
                      className={
                        errors.captcha && touched.captcha
                          ? styles['text-error']
                          : ''
                      }
                    />
                    <div className={styles['input-group']}>
                      {(captchaErr !== '' ||
                        (errors.gst && touched.gst) ||
                        (errors.captcha && touched.captcha)) && (
                        <p className={`${styles.errorMsg} ${styles.errorfont}`}>
                          {captchaErr !== ''
                            ? captchaErr
                            : errors.gst
                              ? errors.gst
                              : errors.captcha}
                        </p>
                      )}
                      {errMsg !== '' && (
                        <p className={styles.errorMsg}>{errMsg}</p>
                      )}
                    </div>
                    <canvas ref={canvasRef} width="200" height="70" />
                    <button
                      onClick={() => {
                        setCaptchaErr('');
                        setFieldValue('captcha', '');
                        initializeCaptcha(canvasRef.current.getContext('2d'));
                      }}
                    >
                      <WsStaticImage
                        width={50}
                        height={50}
                        alt="Reload"
                        src={'/images/furniture-export/reload.png'}
                      />
                    </button>
                  </div>
                  <div className={styles['btn-main']}>
                    <WsButton
                      type="submit"
                      isLoading={loading}
                      disabled={disabled}
                      className={`${styles.inquireBtnInput} ${styles['submit-btn']}`}
                    >
                      Submit
                    </WsButton>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </WsSidebar>
    </div>
  );
};

export default DetailForm;
