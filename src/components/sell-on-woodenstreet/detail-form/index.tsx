import React, { useState, useRef, useEffect } from 'react';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { Field, Form, Formik } from 'formik';

import { AppDispatch } from '@/store';
import styles from './style.module.scss';
import { sellOnWoodenstreet } from '@/store/features/crmSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import {
  email as testEmail,
  phoneRegex,
  gstNumberRegex,
} from '@/utils/commonValidations';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  handleSave: () => void;
}
const initialValues = {
  firstname: '',
  lastname: '',
  email: '',
  mobile: '',
  company: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  captcha: '',
  gst: '',
};

const validationSchema = yup.object().shape({
  lastname: yup.string().trim().required(' '),
  firstname: yup.string().trim().required(' '),
  captcha: yup.string().trim().required(' '),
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
  gst: yup
    .string()
    .trim()
    .matches(gstNumberRegex, 'Please Provide Valid GST Number'),
});
const options = [
  'Select Company Type',
  'Individual',
  'Sole Proprietorship Concern',
  'Partnership Firm – registered / unregistered.',
  'One Person Company.',
  'Private Company.',
  'Public Limited Company – Unlisted & Listed.',
  'Limited Liability Partnership.',
  'Hindu Undivided Family (HUF)',
  'Foreign Company.',
];
const DetailForm: React.FC<Props> = ({ handleSave }) => {
  const canvasRef: any = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const [errMsg, setErrMsg] = useState('');
  const [companyType, setType] = useState('');
  const [category, setCategory] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [captchaErr, setCaptchaErr] = useState('');
  const [captchaText, setCaptchaText] = useState('');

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
  const handleChange2 = (e: any) => {
    setType(e.target.value);
  };
  const handleChange3 = (e: any) => {
    let categories = category;
    const val: string = e.target.value;
    if (categories.includes(val)) {
      categories = category.filter((x) => x !== val);
    } else categories.push(val);
    setCategory(categories);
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
      if (companyType !== '' && companyType !== 'Select Company Type')
        formData.companyType = companyType;
      if (category.length > 0) formData.category = category;
      if (userInput?.trim() === '') setCaptchaErr('please enter captcha');
      else if (userInput === captchaText) {
        setSubmitting(false);
        const response: any = await dispatch(sellOnWoodenstreet(formData));
        if (response?.payload?.code === 200 || response?.code === 200) {
          resetForm();
          handleSave();
          const checkboxs: any = document.getElementsByClassName('checkbox');
          for (let i = 0; i < checkboxs.length; i++) {
            checkboxs[i].checked = false;
          }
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
    <>
      <section className={styles['detail-form-section']}>
        <div className="container">
          <div className={styles['detail-form-main']}>
            <div className={styles['heading']}>
              <h2 className={styles['common-text']}>
                Please fill in the
                <strong> following details</strong>
              </h2>
              <p>
                Before you grab your phone, go through our Frequently Asked
                Questions, made to assist you.
              </p>
            </div>

            <div className={styles['form-main']}>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
              >
                {({ setFieldValue, errors, touched }) => (
                  <Form className={styles['form-detail']}>
                    <h3 className={styles['form-title']}>Business Details</h3>
                    <div className="wdRow ">
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <select
                            name="type"
                            className={styles['form-select']}
                            onChange={handleChange2}
                          >
                            {options.map((val: any, i: number) => (
                              <option value={val} key={'sel' + i}>
                                {val}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <Field
                            id="company"
                            name="company"
                            placeholder="Company Name "
                            className={styles['form-control']}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                        <div className={styles['input-group']}>
                          <Field
                            id="address"
                            name="address"
                            placeholder="Address"
                            className={styles['form-control']}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-12">
                        <div className={styles['input-group']}>
                          <Field
                            id="city"
                            name="city"
                            placeholder="City"
                            className={styles['form-control']}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-12">
                        <div className={styles['input-group']}>
                          <Field
                            id="state"
                            name="state"
                            placeholder="State"
                            className={styles['form-control']}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-12">
                        <div className={styles['input-group']}>
                          <Field
                            type="text"
                            id="pincode"
                            name="pincode"
                            placeholder="Pincode"
                            className={styles['form-control']}
                            maxLength={6}
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const numericValue = text.replace(/[^0-9]/g, '');
                              setFieldValue('pincode', numericValue);
                            }}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-12">
                        <div className={styles['input-group']}>
                          <Field
                            id="gst"
                            name="gst"
                            placeholder="GST#"
                            className={styles['form-control']}
                          />
                        </div>
                      </div>
                      <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                        <div className={styles['category-content']}>
                          <p className={styles['title']}>
                            Categories you Want to Sell In
                          </p>

                          <label>
                            <input
                              type="checkbox"
                              value="Decor"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Decor
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                              value="Lamps &amp; Lights"
                            />
                            Lamps &amp; Lights
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                              value="Outdoor Furniture"
                            />
                            Outdoor Furniture
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Kids Products"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Kids Products
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Curtains"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Curtains
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Cushions"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Cushions
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                              value="Rugs and Carpets"
                            />
                            Rugs and Carpets
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                              value="Wooden Swings/Jhulas"
                            />
                            Wooden Swings/Jhulas
                          </label>
                          <label>
                            <input
                              value="Dining"
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Dining
                          </label>
                          <label>
                            <input
                              value="Bar"
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Bar
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Storage"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Storage
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Mirrors"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Mirrors
                          </label>
                          <label>
                            <input
                              type="checkbox"
                              value="Mattresses"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Mattresses
                          </label>
                          <label>
                            <input
                              value="Other"
                              type="checkbox"
                              className="checkbox"
                              onChange={handleChange3}
                            />
                            Other
                          </label>
                        </div>
                      </div>
                    </div>
                    <h3 className={styles['form-title']}>Personal Details</h3>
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
                    <div className="wdRow ">
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <Field
                            id="firstname"
                            name="firstname"
                            placeholder="First Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              setFieldValue('firstname', str);
                            }}
                            className={`${styles['form-control']} ${errors.firstname && touched.firstname ? styles['text-error'] : ''}`}
                          />
                          {errors.firstname && touched.firstname && (
                            <p className={styles.errorMsg}>
                              Please provide your first name.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <Field
                            id="lastname"
                            name="lastname"
                            placeholder="Last Name *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z]/g, '');
                              setFieldValue('lastname', str);
                            }}
                            className={`${styles['form-control']} ${errors.lastname && touched.lastname ? styles['text-error'] : ''}`}
                          />
                          {errors.lastname && touched.lastname && (
                            <p className={styles.errorMsg}>
                              Please provide your last name.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <Field
                            id="email"
                            name="email"
                            type="email"
                            placeholder="E-Mail *"
                            className={`${styles['form-control']} ${errors.email && touched.email ? styles['text-error'] : ''}`}
                          />
                          {errors.email && touched.email && (
                            <p className={styles.errorMsg}>
                              Please provide your valid email.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                        <div className={styles['input-group']}>
                          <Field
                            type="tel"
                            id="mobile"
                            name="mobile"
                            placeholder="Mobile No *"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const numericValue = text.replace(/[^0-9]/g, '');
                              setFieldValue('mobile', numericValue);
                            }}
                            className={`${styles['form-control']} ${errors.mobile && touched.mobile ? styles['text-error'] : ''}`}
                          />
                          {errors.mobile && touched.mobile && (
                            <p className={styles.errorMsg}>
                              Please provide your valid phone number.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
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
                        <canvas ref={canvasRef} width="200" height="70" />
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
          </div>
        </div>
      </section>
    </>
  );
};

export default DetailForm;
