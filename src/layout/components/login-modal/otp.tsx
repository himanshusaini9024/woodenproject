import WsStaticImage from '@/components/common/WsStaticImage';
import { userService } from '@/services/userService';
import { RootState } from '@/store';
import {
  hideOtp,
  resetLoginModal,
  setForgotData,
  setForgotOtpCheck,
  setLoginOtpCheck,
  setNewPasswordData,
  setOtpMobileData,
  showForgot,
  showLogin,
  showMobileLoginModal,
  showNewPassword,
  showSignUp,
} from '@/store/features/loginSlice';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import OtpInput from 'react-otp-input';
import { useDispatch, useSelector } from 'react-redux';
import { Slide, toast } from 'react-toastify';
import * as yup from 'yup';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  isMobile: boolean;
  // Define the props for your component here
}
const Otp: React.FC<Props> = ({
  isMobile,
  /* Destructure props here */
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [counter, setCounter] = useState(60);
  const { signupData, loginOtpCheck, otpMobile, forgotOtpCheck, forgotInput } =
    useSelector((state: RootState) => state.loginModal);

  const showLoginBlock = (e: any) => {
    e?.preventDefault();
    if (loginOtpCheck) {
      dispatch(setLoginOtpCheck(false));
      dispatch(setOtpMobileData(''));
    }
    if (forgotOtpCheck) {
      dispatch(setNewPasswordData({}));
      dispatch(setForgotOtpCheck(false));
      dispatch(setForgotData(''));
    }
    dispatch(showLogin());
    dispatch(hideOtp());
  };

  const showPreviousBlock = () => {
    dispatch(hideOtp());
    if (loginOtpCheck) {
      dispatch(showMobileLoginModal());
    } else if (forgotOtpCheck) {
      dispatch(showForgot());
    } else {
      dispatch(showSignUp());
    }
  };

  useEffect(() => {
    const timer: any =
      counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
    return () => clearInterval(timer);
  }, [counter]);
  const resendOtp = async () => {
    try {
      if (loading) return;
      setLoading(true);
      if (!forgotOtpCheck) {
        if (signupData?.telephone || otpMobile)
          await userService
            .loginWithOtp({
              email: signupData.email ?? '',
              telephone: Number(signupData.telephone ?? otpMobile),
              type: 'sendotp',
            })
            .then((res) => res)
            .catch((error) => {
              console.error('error', error);
            });
      } else if (typeof forgotInput == 'string' && forgotInput?.includes('@')) {
        await userService
          .forgotWithEmail({
            email: forgotInput,
            type: 'resetPassword',
          })
          .then((res) => res)
          .catch((error) => {
            console.error('error', error);
          });
      } else {
        await userService
          .loginWithOtp({
            email: signupData.email ?? '',
            telephone: Number(loginOtpCheck ? otpMobile : forgotInput),
            type: loginOtpCheck ? 'sendotp' : 'resetPassword',
          })
          .then((res) => res)
          .catch((error) => {
            console.error('error', error);
          });
      }
      setCounter(60);
    } catch (error) {
      console.error('sendOtp error  :', error);
    }
    setLoading(false);
  };
  return (
    <div id="submit_otp_popup_wrapper" className={styles['otp_popup-section']}>
      <Formik
        initialValues={{
          otp: '',
          type: 'sendotp',
        }}
        validateOnBlur={false}
        validateOnChange={true}
        onSubmit={async (formData, { resetForm }) => {
          try {
            setLoading(true);
            if (loginOtpCheck) {
              await userService
                .verifyOtp({ ...formData, mobile: otpMobile, type: 'sendotp' })
                .then((data: any) => {
                  if (data.code == 200) {
                    toast.success(
                      'Logged-In',
                      {
                        position: 'top-right',
                        autoClose: 2000,
                        hideProgressBar: true,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: 'dark',
                        transition: Slide,
                      }
                    );
                    dispatch(resetLoginModal());
                    resetForm();
                    window.location.reload();
                    if (typeof window.webengage !== 'undefined' && window.webengage) {
                      try {
                        trackWebengageUser({
                          id: data?.data?.telephone,
                          email: data?.data?.email,
                          firstname: data?.data?.firstname,
                          lastname: data?.data?.lastname,
                          phone: data?.data?.telephone,
                        });

                        const phoneNumber = data?.data?.telephone && `+91${data?.data?.telephone.replace(/^\+91/, '')}`;

                        trackEvent('Login Using Otp ', {
                          customer_id: phoneNumber,
                          email: data?.data?.email,
                          phone: phoneNumber,

                          device: 'desktop'
                        })
                      } catch (error) {
                        console.error('WebEngage error for otp tracking ')
                      }


                    }
                  } else setError(data.message || 'Something went wrong!!');
                })
                .catch((error) => {
                  setError(error.message || 'Something went wrong!!');
                });
              setLoading(false);
            } else if (forgotOtpCheck) {
              await userService
                .verifyForgotOtp({
                  ...formData,
                  identifier: forgotInput,
                  type: 'resetPassword',
                })
                .then((data: any) => {
                  if (data.code == 200) {
                    dispatch(setForgotOtpCheck(false));
                    dispatch(setForgotData(''));
                    dispatch(hideOtp());
                    dispatch(showNewPassword());
                    dispatch(
                      setNewPasswordData({
                        customer_id: data?.data?.customerId,
                      })
                    );
                    resetForm();
                    if (typeof window.webengage !== 'undefined' && window.webengage) {
                      try {
                        trackWebengageUser({
                          id: data?.data?.telephone,
                          email: data?.data?.email,
                          firstname: data?.data?.firstname,
                          lastname: data?.data?.lastname,
                          phone: data?.data?.telephone,
                        });

                        const phoneNumber = data?.data?.telephone && `+91${data?.data?.telephone.replace(/^\+91/, '')}`;

                        trackEvent('Login Using Otp ', {
                          customer_id: phoneNumber,
                          email: data?.data?.email,
                          phone: phoneNumber,

                          device: 'desktop'
                        })
                      } catch (error) {
                        console.error('WebEngage error for otp tracking ')
                      }


                    }
                  } else setError(data.message || 'Something went wrong!!');
                })
                .catch((error) => {
                  setError(error.message || 'Something went wrong!!');
                });
              setLoading(false);
            } else {
              await userService
                .checkOtp({ ...formData, identifier: signupData.telephone })
                .then((data: any) => {
                  if (data.code == 200) {
                    toast.success('Registered Successfully');
                    dispatch(resetLoginModal());
                    resetForm();
                    try {
                      if (typeof window.webengage !== 'undefined' && window.webengage) {
                        const phoneNumber = data?.data?.telephone && `+91${data?.data?.telephone.replace(/^\+91/, '')}`;

                        window.webengage.user.login(phoneNumber);

                      }
                    } catch (error) {

                    }
                    window.location.reload();
                  } else setError(data.message || 'Something went wrong!!');
                })
                .catch((error) => {
                  setError(error.message || 'Something went wrong!!');
                });
              setLoading(false);
            }
          } catch (error) {
            console.error('onSubmit={ ~ error:', error);
          }
          setLoading(false);
        }}
        validationSchema={yup.object({
          otp: yup
            .string()
            .required()
            .length(4, 'Please provide valid Otp')
            .label('Otp'),
        })}
      >
        {({ errors, handleChange, touched }) => (
          <Form
            autoComplete="off"
            className={styles['field__form']}
            id="otp_form"
          >
            <input
              type="hidden"
              className={styles['tokinput']}
              name="token"
              value=""
            />
            <div className={styles['heading']}>
              <h3 id="otphead" className={styles['login-head']}>
                Verify OTP
              </h3>
              {!forgotOtpCheck ? (
                <p>
                  Enter the OTP sent to your registered
                  <span id="otptext"> Email</span> or
                  <span id="otptext"> Mobile Number</span>:
                  <strong className={styles['mobile']}>
                    {signupData.telephone || otpMobile || ''}
                  </strong>
                  <small
                    className={`${styles['editlink']} ${styles['inline-block']}`}
                    onClick={showPreviousBlock}
                  >
                    Edit
                  </small>
                </p>
              ) : (
                <p>
                  Enter the OTP sent to your registered{' '}
                  <span id="otptext">
                    {typeof forgotInput === 'string'
                      ? 'Email address'
                      : 'Mobile Number'}{' '}
                    & reset the password
                  </span>
                  : <strong className="mobile"></strong>
                  <small
                    className={styles['editlink']}
                    onClick={showPreviousBlock}
                  >
                    Edit
                  </small>
                </p>
              )}
              <p
                id="otp_message"
                className={`${styles['cart_error']} ${styles['warning']}`}
                style={{
                  padding: 0,
                  fontSize: '12px',
                  color: '#e32526',
                  lineHeight: 'normal',
                }}
              >
                {error}
              </p>
            </div>
            <input
              type="hidden"
              name="pagesource"
              className={`${styles['field__input']}`}
              value="onload"
            />
            <input type="hidden" className={styles['login']} value="0" />
            <div
              className={`${styles['box']} ${styles['field']} ${styles['digit-group']}`}
            >
              <Field name="otp">
                {({ field: { value } }: { field: any }) => (
                  <OtpInput
                    value={value}
                    onChange={(val) => {
                      setError(''), handleChange('otp')(val);
                    }}
                    numInputs={4}
                    inputStyle={`${styles['field__input']}`}
                    renderInput={(props) => (
                      <input
                        {...props}
                        type="tel"
                        id="digit-1"
                        name="digit-1"
                        data-next="digit-2"
                        maxLength={1}
                        className={`${styles['field__input']}`}
                      />
                    )}
                  />
                )}
              </Field>
              {errors.otp && touched.otp && (
                <p
                  id="reg_form_email"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.otp}
                </p>
              )}
            </div>
            {counter == 0 ? (
              <div
                className={`${styles['otp-resend']} ${styles['fied-flexld']}`}
              >
                <p id="warning" className={styles['warning']}></p>
                <p className={styles['resendOTP']} onClick={resendOtp}>
                  Resend Code
                </p>
              </div>
            ) : (
              <div className={styles['otp-timer']}>
                <span id="timer">
                  {counter == 60
                    ? '1:00'
                    : `00:${counter.toLocaleString('en-US', {
                      minimumIntegerDigits: 2,
                      useGrouping: false,
                    })}`}
                </span>
              </div>
            )}
            <div
              className={`${styles['signup-block']} ${styles['registration-block']}`}
            >
              {/* <p> New to Woodenstreet?<Linkhref={'#'}onClick={showLoginBlock}>Register Here</Link></p> */}
              <WsButton
                type="submit"
                className={`${styles['sign-btn']} ${styles['button-disabled']}`}
                id="submit_otp_btn"
                isLoading={loading}
                disabled={loading}
              >
                <i className={styles['loader']}>
                  <WsStaticImage
                    src={'/images/spinner-solid.png'}
                    alt="loader"
                    width={16}
                    height={16}
                  />
                </i>
                {isMobile ? 'Verify' : 'Submit OTP'}
              </WsButton>
              <p className={styles['reg-text']}>
                <a onClick={showLoginBlock}>Signin Using Email</a>
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Otp;
