import { Field, Form, Formik, useFormikContext } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { userService } from '@/services/userService';
import {
  hideLogin,
  hideLoginModal,
  showForgot,
  showOtp,
  showSignUp,
} from '@/store/features/loginSlice';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  // Define the props for your component here
}
const ValidateFields = (props: any) => {
  const [oldVales, setOldValues] = useState({ email: '', password: '' });
  const { values, validateField }: { values: any; validateField: any } =
    useFormikContext();
  useEffect(() => {
    if (values.email && values.email != oldVales.email) {
      validateField('email');
    }
    if (values.password && values.password != oldVales.password) {
      validateField('password');
    }
    setOldValues({ email: values.email, password: values.password });
    props.setError('');
  }, [values.email, values.password]);
};

const MobileLoginForm: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch();
  //   const [isShowPassword, setIsShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const showForgotPassword = () => {
    dispatch(hideLogin());
    dispatch(showForgot());
  };

  const showSignUpBlock = (e?: any) => {
    e?.preventDefault();
    dispatch(hideLogin());
    dispatch(showSignUp());
  };

  const showOtpBlock = () => {
    dispatch(hideLogin());
    dispatch(showOtp());
  };

  return (
    <div id="login_popup_wrapper" className={styles['login-popup-section']}>
      <Formik
        initialValues={{
          email: '',
          password: '',
        }}
        validateOnBlur={false}
        validateOnChange={false}
        onSubmit={(formData, { resetForm }) => {
          setLoading(true);
          return userService
            .login(formData)
            .then((data: any) => {
              setLoading(false);
              if (data.code == 200) {
                if (data?.two_factor_login) {
                  showOtpBlock();
                } else {
                  const smartechData = {
                    type: 'dispatch',
                    event: 'Login',
                    data: {
                      'pk^mobile': data?.data?.telephone,
                      email: data?.data?.email,
                      PINCODE: data?.data?.pincode || '313001',
                      FIRST_NAME:
                        data?.data?.firstname + ' ' + data?.data?.lastname,
                      DEVICE: 'mobile',
                    },
                  };
                  if (typeof window.webengage !== 'undefined' && window.webengage) {
                    trackWebengageUser({
                      id: data?.data?.telephone,
                      email: data?.data?.email,
                      firstname: data?.data?.firstname,
                      lastname: data?.data?.lastname,
                      phone: data?.data?.telephone,
                    });
                    trackEvent('Login Clicked',);
                  }
                  if (typeof window.smartech === 'function') {
                    window.smartech(
                      'dispatch',
                      smartechData.event,
                      smartechData.data
                    );
                  }
                  toast.success('Logged-In');
                }
                dispatch(hideLoginModal());
                resetForm();
              } else {
                setLoading(false);
                setError(data.message || 'Something went wrong!!');
              }
            })
            .catch((error) => {
              setLoading(false);
              setError(error.message || 'Something went wrong!!');
            });
        }}
        validationSchema={yup.object({
          email: yup.string().trim().required('This field is required'),
          password: yup.string().trim().required('This field is required'),
        })}
      >
        {({ errors, touched, values }) => (
          <Form
            autoCapitalize="off"
            className={styles['field__form']}
            id="login_form_pop"
          >
            {/* @ts-expect-error Server Component */}
            <ValidateFields setError={setError} />
            <input
              type="hidden"
              className={styles['tokinput']}
              name="token"
              value=""
            />
            <div className={styles['heading']}>
              <h3 id="login-head" className={styles['login-head']}>
                Login
              </h3>
              {/* <p className={styles['help-center']}>To Initiate Return</p> */}
              <p id="default">Track your order, create wishlist &amp; more</p>
              <p
                id="message"
                className={`${styles['cart_error']} ${styles['warning']} `}
                style={{ display: 'block', color: 'red' }}
              >
                {error}
              </p>
            </div>
            <div
              className={`${styles['box']} ${styles['field']} ${values.email ? styles['field--not-empty'] : ''}`}
            >
              <label
                className={`${styles['field__label']} ${styles['label1']}`}
              >
                Email Id
              </label>
              <Field
                autoComplete=""
                type="text"
                id="login_email"
                name="email"
                placeholder="Email ID/ Mobile No"
                className={`${styles['field__input']}`}
              />
              {errors.email && touched.email && (
                <p
                  id="reg_form_email"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.email}
                </p>
              )}
            </div>

            <span
              onClick={showForgotPassword}
              className={styles['forgot-pass']}
            >
              Forgot Password?
            </span>
            <button
              type="button"
              className={`${styles['common-btn']} ${styles['without-bg']} ${styles['link-mobile']}`}
              id="otp_btn"
              onClick={showOtpBlock}
            >
              Login Using Otp
            </button>
            <input type="hidden" name="redirect2" value="" />
            <input
              type="hidden"
              name="pagesource"
              className={styles['register_pagesource']}
              value="onload"
            />
            <div className={styles['signup-block']}>
              <WsButton
                type="submit"
                // name="login_submit_btn"
                className={styles['sign-btn']}
                id="login_submit_btn"
                isLoading={loading}
              >
                <i className={styles['loader']}>
                  <WsStaticImage
                    src={'/images/spinner-solid.png'}
                    alt="loader"
                    width={16}
                    height={16}
                  />
                </i>
                Log In
              </WsButton>
              <p>
                New to Woodenstreet?
                <Link href={'/register'} onClick={showSignUpBlock}>
                  Register Here
                </Link>
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default MobileLoginForm;
