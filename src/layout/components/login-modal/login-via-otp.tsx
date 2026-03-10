import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import {
  hideMobileLoginModal,
  setForgotOtpCheck,
  setLoginOtpCheck,
  setOtpMobileData,
  showLogin,
  showOtp,
  showSignUp,
} from '@/store/features/loginSlice';
import { Field, Form, Formik, useFormikContext } from 'formik';
import * as yup from 'yup';
import { userService } from '@/services/userService';
import { phoneRegex } from '@/utils/commonValidations';
import { RootState } from '@/store';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  // Define the props for your component here
}
const ValidateFields = (props: any) => {
  const [oldVales, setOldValues] = useState({ telephone: '' });
  const { values, validateField }: { values: any; validateField: any } =
    useFormikContext();
  useEffect(() => {
    if (values.telephone && values.telephone != oldVales.telephone) {
      validateField('telephone');
    }
    setOldValues({ telephone: values.telephone });
    props.setError('');
  }, [values.telephone]);
};

const LoginOTPForm: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { otpMobile } = useSelector((state: RootState) => state.loginModal);
  const showSignUpBlock = (e: any) => {
    e?.preventDefault();
    dispatch(setLoginOtpCheck(false));
    dispatch(setOtpMobileData(''));
    dispatch(hideMobileLoginModal());
    dispatch(showSignUp());
  };
  useEffect(() => {
    if (error !== '')
      setTimeout(() => {
        setError('');
      }, 4000);
  }, [error]);
  const showOtpBlock = () => {
    dispatch(hideMobileLoginModal());
    dispatch(showOtp());
  };
  const showLoginBlock = () => {
    dispatch(hideMobileLoginModal());
    dispatch(showLogin());
  };

  return (
    <div id="login_popup_wrapper" className={styles['login-popup-section']}>
      <Formik
        initialValues={{
          telephone: otpMobile || '',
          type: 'sendotp',
        }}
        validateOnBlur={false}
        validateOnChange={false}
        onSubmit={(formData) => {
          setLoading(true);
          return userService
            .loginWithOtp({
              telephone: Number(formData.telephone),
              type: 'sendotp',
            })
            .then((data) => {
              setLoading(false);
              if (data.code == 200) {
                dispatch(setOtpMobileData(Number(formData.telephone)));
                dispatch(setLoginOtpCheck(true));
                dispatch(setForgotOtpCheck(false));
                showOtpBlock();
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
          telephone: yup
            .string()
            .trim()
            .required('Phone number is required')
            .matches(phoneRegex, 'Phone number is not valid')
            .test(
              'len',
              'Phone Number Must be exactly 10 characters',
              (val: any) => {
                return val?.length === 10;
              }
            )
            .nullable(),
        })}
      >
        {({ errors, touched, values, handleChange }) => (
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
                Login via OTP
              </h3>
              {/* <p className={styles['help-center']}>To Initiate Return</p> */}
              <p id="default">Enter your registered mobile number</p>
              <p
                id="message"
                className={`${styles['cart_error']} ${styles['warning']} `}
                style={{ display: 'block', color: 'red' }}
              >
                {error ? 'Please Enter your registered Mobile Number' : ''}
              </p>
            </div>
            <div
              className={`${styles['box']} ${styles['field']} ${values.telephone ? styles['field--not-empty'] : ''}`}
            >
              <label
                className={`${styles['field__label']} ${styles['label1']}`}
              >
                Mobile No.
              </label>
              <Field
                type="text"
                maxLength={10}
                onChange={(e: any) => {
                  const text = e.target.value;
                  const numericValue = text.replace(/[^0-9]/g, '');
                  handleChange('telephone')(numericValue);
                }}
                placeholder="Mobile No"
                name="telephone"
                className={`${styles['field__input']}`}
                id="telephone"
              />
              {errors.telephone && touched.telephone && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.telephone}
                </p>
              )}
            </div>
            <button
              type="button"
              className={`${styles['common-btn']} ${styles['without-bg']} ${styles['link-mobile']}`}
              id="otp_btn"
              onClick={showLoginBlock}
            >
              Login Using Password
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
                Send Otp
              </WsButton>
              <p>
                New to Woodenstreet?
                <Link href={'/register'} onClick={showSignUpBlock}>
                  Register Here
                </Link>
              </p>
              <div className={styles['sign-or-line']}>
                <p>Or</p>{' '}
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginOTPForm;
