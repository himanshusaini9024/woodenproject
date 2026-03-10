import { Field, Form, Formik, FormikProps } from 'formik';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { userService } from '@/services/userService';
import { AppDispatch, RootState } from '@/store';

import {
  fetchStateAndCity,
  isUserAlreadyPresent,
} from '@/store/features/commonSlice';
import { addSignupLead, addSignupLeads } from '@/store/features/crmSlice';
import {
  hideSignUp,
  setSignUpData,
  showLogin,
  showOtp,
} from '@/store/features/loginSlice';
import { email, phoneRegex } from '@/utils/commonValidations';
import { getCookie, setCookie } from 'cookies-next';

import { setStorePincode } from '@/store/features/storeLocationSlice';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  // Define the props for your component here
}
const Signup: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch<AppDispatch>();
  const signupData = useSelector(
    (state: RootState) => state?.loginModal?.signupData
  );
  const [city, setCity] = useState('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDisable, setDisable] = useState(false);
  const [isPinExist, setPinExist] = useState(true);
  const [isEmailExist, setEmailExist] = useState(false);
  const [isPhoneExist, setPhoneExist] = useState(false);
  const [isContinue, setIsContinue] = useState(
    signupData.telephone ? true : false
  );
  const pincode = getCookie('pincode');
  useEffect(() => {
    if (signupData?.pincode || pincode) checkPin(signupData.pincode || pincode);
  }, [signupData]);
  const showLoginBlock = (e: any) => {
    e?.preventDefault();
    dispatch(showLogin());
    dispatch(hideSignUp());
  };
  const handleShowHidePassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  const showOtpBlock = () => {
    dispatch(hideSignUp());
    dispatch(showOtp());
  };

  const validationSchema = yup.object({
    firstname: yup
      .string()
      .trim()
      .matches(/^[a-zA-Z. ]+$/, 'Please provide valid name')
      .required('Please provide valid name'),
    // .matches(fullNameRegex, 'Please Provide Full Name.'),
    email: yup
      .string()
      .matches(email, 'Please provide valid email')
      .required('Please provide valid email')
      .trim()
      .label('Email'),
    telephone: yup
      .string()
      .trim()
      .required('Please provide 10 digit mobile no.')
      .matches(phoneRegex, 'Mobile number is not valid')
      .test(
        'len',
        'Mobile Number Must be exactly 10 characters',
        (val: any) => {
          return val?.length === 10;
        }
      )
      .nullable(),
    password: yup
      .string()
      .trim()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters'),
    pincode: yup
      .string()
      .nullable()
      .required('Please provide 6 digit pincode')
      .typeError('Please enter valid pin code.')
      .test('len', 'Please enter valid pin code.', (val: any) => {
        return `${val}`.length == 6;
      })
      .label('Pincode'),
  });

  interface FormValues {
    firstname: string;
    email: string;
    telephone: number;
    password: string;
    isGuest: number;
    pincode: number;
  }
  const isContinueDisabled = (touched: any, errors: any) =>
    Object.keys(touched).length == 0 || errors?.telephone || errors?.pincode;

  const getFirstNameAndLastName = (fullName: string) => {
    fullName = fullName.trim();
    const spaceIndex = fullName.indexOf(' ');
    if (spaceIndex === -1) {
      return {
        firstName: fullName,
        lastName: '',
      };
    }
    const firstName = fullName.substring(0, spaceIndex);
    const lastName = fullName.substring(spaceIndex + 1);

    return { firstName, lastName };
  };
  const checkPhone = async (phone: any): Promise<boolean> => {
    const isExist = await dispatch(isUserAlreadyPresent(phone)).then(
      (response: any) =>
        response?.payload?.code === 200 &&
        Object.keys(response?.payload?.data?.user)?.length !== 0
    );
    setPhoneExist(isExist);
    return isExist;
  };
  const checkPin = async (pincode: any) => {
    const isExist = await dispatch(fetchStateAndCity(pincode)).then(
      (response: any) => {
        if (response?.payload?.code == 200) {
          setCity(response?.payload?.data?.result?.city ?? '');
          setCookie('city', response?.payload?.data?.result?.city);
          setCookie('pincode', response?.payload?.data?.result?.postcode);
          dispatch(setStorePincode(response?.payload?.data?.result?.postcode));
          return true;
        }
        return false;
      }
    );
    setPinExist(isExist);
  };

  const checkEmail = async (emailText: string): Promise<boolean> => {
    const isExist = await dispatch(isUserAlreadyPresent(emailText)).then(
      (response: any) =>
        response?.payload?.code === 200 &&
        Object.keys(response?.payload?.data?.user)?.length !== 0
    );
    setEmailExist(isExist);
    return isExist;
  };

  return (
    <div id="signup_popup_wrapper" className={styles['signup_popup-section']}>
      <Formik
        initialValues={{
          firstname: signupData.firstname || '',
          email: signupData.email || '',
          telephone: signupData.telephone || '',
          password: signupData.password || '',
          isGuest: 0,
          pincode: signupData.pincode || pincode || '',
        }}
        onSubmit={async (formData, { resetForm }) => {
          const source = 'Web';
          const method = 'Register';
          const phoneExists = await checkPhone(formData.telephone);
          if (phoneExists) {
            // toast.error('Mobile No. is already registered! Please Sign in');
            setLoading(false);
            setDisable(false);
            return;
          }
          const emailExists = await checkEmail(formData.email);
          if (emailExists) {
            // toast.error('Email is already registered! Please Sign in');
            setLoading(false);
            setDisable(false);
            return;
          }
          if (isEmailExist || !isPinExist || isPhoneExist) return;
          setLoading(true);
          setDisable(true);
          const values = { ...formData, lastname: '' };
          const { firstName, lastName } = getFirstNameAndLastName(
            formData.firstname
          );
          values.firstname = firstName;
          values.lastname = lastName;
          await userService
            .register({ ...values, customer_id: signupData.customer_id || '' })
            .then(async (data: any) => {
              if (Object.keys(data.data).length > 0) {
                const { user } = data.data;
                dispatch(
                  setSignUpData({
                    ...formData,
                    customer_id: user.customer_id ?? user?.[0] ?? 0,
                  })
                );

                const smartechData = {
                  type: 'dispatch',
                  event: 'Registration',
                  data: {
                    source: 'Web',
                    method: 'Register',
                  },
                };

                const smartechDataList = {
                  type: 'contact',
                  event: '2',
                  data: {
                    'pk^mobile': data?.data?.user?.telephone,
                    email: data?.data?.user?.email,
                    PINCODE: data?.data?.user?.pincode || '313001',
                    FIRST_NAME:
                      data?.data?.user?.firstname + ' ' + data?.data?.lastname,
                    DEVICE: 'desktop',
                  },
                };
                if (typeof window.smartech === 'function') {
                  window.smartech(
                    'dispatch',
                    smartechData.event,
                    smartechData.data
                  );
                  window.smartech(
                    'contact',
                    smartechDataList.event,
                    smartechDataList.data
                  );
                }

                if (typeof window.webengage !== 'undefined' && window.webengage) {


                  trackWebengageUser({
                    id: user.telephone,
                    email: user.email,
                    firstname: user.firstname,
                    lastname: user.lastname,
                    phone: user.telephone,
                    Pincode: data?.data?.user?.pincode || '313001',
                  });
                  const phoneNumber = user.telephone && `+91${user.telephone.replace(/^\+91/, '')}`;
                  trackEvent('Registration Success', {
                    customer_id: phoneNumber,
                    email: user.email,
                    phone: phoneNumber,
                    source,
                    method,
                    device: 'desktop',
                    Pincode: data?.data?.user?.pincode
                  })

                }
                const leadId: any = await dispatch(
                  addSignupLeads({ ...formData, city })
                );
                if (leadId?.payload?.data?.data?.leadId) {
                  setCookie('leadIdjour', leadId?.payload?.data?.data?.leadId, {
                    maxAge: 1 * 24 * 60 * 60,
                    path: '/',
                  });
                  setCookie('leadIdjourMob', values.telephone, {
                    maxAge: 1 * 24 * 60 * 60,
                    path: '/',
                  });
                }

                showOtpBlock();
                resetForm();
              } else toast.error(data.message);
            })
            .catch((error) => {
              toast.error(error.message);
            });

          await userService.sendOtp({
            ...formData,
          });
          setLoading(false);
          setTimeout(() => {
            setDisable(false);
          }, 2500);
        }}
        validationSchema={validationSchema}
        validateOnChange
      >
        {({
          errors,
          touched,
          values,
          handleChange,
          setErrors,
          setTouched,
          validateForm,
        }: FormikProps<FormValues>) => (
          <>
            <Form autoComplete="off">
              <input
                type="hidden"
                className={styles['tokinput']}
                name="token"
              />
              <div className={styles['heading']}>
                <h3 className={styles['login-head']}>Register</h3>
                <p>Get exclusive discounts, newsletters and more</p>
                <p
                  id="register_message"
                  className={`${styles['cart_error']} ${styles['warning']}`}
                ></p>
              </div>
              <div
                id="register_form_pop"
                className={isContinue ? styles['signup-main'] : ''}
              >
                <div
                  className={`${styles['box']} ${styles['field']} ${values.telephone ? styles['field--not-empty'] : ''}`}
                >
                  <label className={styles['field__label']}>Mobile No.</label>
                  <Field
                    type="text"
                    maxLength={10}
                    onChange={(e: any) => {
                      setPhoneExist(false);
                      const text = e.target.value;
                      const numericValue = text.replace(/[^0-9]/g, '');
                      handleChange('telephone')(numericValue);
                      // numericValue.length === 10 && checkPhone(numericValue);
                    }}
                    placeholder="Mobile No.*"
                    name="telephone"
                    className={`${styles['field__input']} ${isPhoneExist || (errors.telephone && touched.telephone) ? styles['display-block-field'] : ''}`}
                    id="telephone"
                    autoComplete="off"
                  />
                  {(isPhoneExist ||
                    (errors.telephone && touched.telephone)) && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.telephone ??
                          'Mobile No. is already registered! Please Sign in'}
                      </p>
                    )}
                </div>
                <div
                  className={`${styles['mobilecss']} ${styles['clearfix']} ${isContinue ? styles['one-half'] : ''}`}
                >
                  <div
                    className={`${styles['box']} ${styles['field']} ${values.pincode ? styles['field--not-empty'] : ''}`}
                  >
                    <label className={styles['field__label']}>Pin Code</label>
                    <Field
                      type="text"
                      maxLength={6}
                      autoComplete="off"
                      onChange={(e: any) => {
                        setPinExist(true);
                        const text = e.target.value;
                        const numericValue = text.replace(/[^0-9]/g, '');
                        handleChange('pincode')(numericValue);
                        numericValue.length === 6 && checkPin(numericValue);
                      }}
                      placeholder="Pin Code*"
                      name="pincode"
                      className={`${styles['field__input']} ${!isPinExist || (errors.pincode && touched.pincode) ? styles['display-block-field'] : ''}`}
                      id="pincode"
                    />
                    <p className={styles['pincodeloader']}></p>
                    <input type="hidden" name="city" id="input_city" value="" />
                    <input
                      type="hidden"
                      name="state"
                      id="input_state"
                      value=""
                    />
                    <input type="hidden" name="cxid" id="cxid" value="" />
                    {(!isPinExist || (errors.pincode && touched.pincode)) && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.pincode ?? 'Please enter valid pincode'}
                      </p>
                    )}
                  </div>
                  <div
                    className={`${styles['box']} ${styles['field']} ${styles['pincode']} ${styles['next-step']} ${values.firstname ? styles['field--not-empty'] : ''}`}
                  >
                    <label className={styles['field__label']}>Name</label>
                    <Field
                      type="text"
                      placeholder="Name*"
                      name="firstname"
                      autoComplete="off"
                      className={`${styles['field__input']} ${errors.firstname && touched.firstname ? styles['display-block-field'] : ''}`}
                      id="register_firstname"
                      onChange={(e: any) => {
                        const text = e.target.value;
                        const str = text.replace(/[^a-zA-Z ]/g, '');
                        handleChange('firstname')(str);
                      }}
                    />
                    {errors.firstname && touched.firstname && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.firstname}
                      </p>
                    )}
                  </div>
                </div>
                <div
                  className={`${styles['box']} ${styles['field']} ${styles['pincode']} ${styles['next-step']} ${values.email ? styles['field--not-empty'] : ''}`}
                >
                  <label className={styles['field__label']}>Email Id</label>
                  <Field
                    type="email"
                    id="register_email"
                    placeholder="Email Address*"
                    name="email"
                    autoComplete="off"
                    onChange={(e: { target: { value: any } }) => {
                      setEmailExist(false);
                      const text = e.target.value;
                      handleChange('email')(text);
                      // email.test(text) && checkEmail(text);
                    }}
                    className={`${styles['field__input']} ${isEmailExist || (errors.email && touched.email) ? styles['display-block-field'] : ''}`}
                  />
                  {(isEmailExist || (errors.email && touched.email)) && (
                    <p
                      id="reg_form_email"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.email ?? 'Email is already exists!'}
                    </p>
                  )}
                </div>
                <div
                  className={`${styles['box']} ${styles['field']} ${styles['next-step']} ${values.password ? styles['field--not-empty'] : ''}`}
                >
                  <label className={styles['field__label']}>Password</label>
                  <Field
                    type={isShowPassword ? 'text' : 'password'}
                    placeholder="Password*"
                    name="password"
                    maxLength={20}
                    id="register_password"
                    autoComplete="off"
                    className={`${styles['field__input']} ${errors.password && touched.password ? styles['display-block-field'] : ''}`}
                  />
                  <span onClick={handleShowHidePassword}>
                    {isShowPassword ? 'Hide' : 'Show'}
                  </span>
                  {errors.password && touched.password && (
                    <p
                      id="reg_form_email"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.password}
                    </p>
                  )}
                </div>
                <input
                  type="hidden"
                  name="pagesource"
                  id="register_pagesource"
                  className={`${styles['register_pagesource']}`}
                  value="onload"
                />
                <input type="hidden" name="redirect2" value="" />
                <input type="hidden" name="login" className="login" value="0" />
                <input type="hidden" name="userput_otp" id="userOTP" value="" />
                <div
                  className={`${styles['signup-block']} ${styles['registration-block']} ${styles['registration-block1']}`}
                >
                  <p className={styles['reg-text']}>
                    By continuing, I agree to the
                    <Link
                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/terms-of-use`}
                      target="_blank"
                    >
                      Terms of Use
                    </Link>{' '}
                    &amp;
                    <Link
                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/security-and-privacy`}
                      target="_blank"
                    >
                      Privacy Policy
                    </Link>
                  </p>
                  {isContinue ? (
                    <WsButton
                      type="submit"
                      id="continue"
                      isLoading={loading}
                      disabled={isDisable}
                      className={styles['sign-btn']}
                    >
                      <i className={styles['loader']}>
                        <WsStaticImage
                          src={'/images/spinner-solid.png'}
                          alt="loader"
                          width={16}
                          height={16}
                        />
                      </i>
                      Continue
                    </WsButton>
                  ) : (
                    <WsButton
                      type="button"
                      id="continue"
                      onClick={async () => {
                        setTouched({
                          telephone: true,
                          pincode: true,
                        });

                        await validateForm();
                        const leadId: any = await dispatch(
                          addSignupLead({
                            ...values,
                            city,
                          })
                        );

                        if (leadId?.payload?.data?.data?.leadId) {
                          setCookie(
                            'leadIdjour',
                            leadId?.payload?.data?.data?.leadId,
                            {
                              maxAge: 1 * 24 * 60 * 60,
                              path: '/',
                            }
                          );
                          setCookie('leadIdjourMob', values.telephone, {
                            maxAge: 1 * 24 * 60 * 60,
                            path: '/',
                          });
                        }

                        if (
                          !isPinExist ||
                          isPhoneExist ||
                          isContinueDisabled(touched, errors)
                        )
                          return;
                        setIsContinue(true);
                        setTimeout(() => {
                          setErrors({});
                          setTouched({});
                        }, 0);
                      }}
                      className={styles['sign-btn']}
                    >
                      <i className={styles['loader']}>
                        <WsStaticImage
                          src={'/images/spinner-solid.png'}
                          alt="loader"
                          width={16}
                          height={16}
                        />
                      </i>
                      Continue
                    </WsButton>
                  )}
                  <p className={styles['reg-text-already']}>
                    Already have an account?
                    <Link href={'/login'} onClick={showLoginBlock}>
                      Sign in
                    </Link>
                  </p>
                  <div className={styles['sign-or-line']}>
                    <p>Or</p>{' '}
                  </div>
                </div>
              </div>
            </Form>
          </>
        )}
      </Formik>
    </div>
  );
};

export default Signup;
