import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import {
  showLogin,
  hideForgot,
  showOtp,
  setForgotData,
  setForgotOtpCheck,
  setLoginOtpCheck,
} from '@/store/features/loginSlice';
import { Field, Form, Formik, useFormikContext } from 'formik';
import * as yup from 'yup';
import { userService } from '@/services/userService';
import { email, phoneRegex } from '@/utils/commonValidations';
import { RootState } from '@/store';
import dynamic from 'next/dynamic';
// import WsStaticImage from '@/components/common/WsStaticImage';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  // Define the props for your component here
}
const ValidateFields = (props: any) => {
  const [oldVales, setOldValues] = useState({ identifier: '' });
  const { values, validateField }: { values: any; validateField: any } =
    useFormikContext();
  useEffect(() => {
    if (values.identifier && values.identifier != oldVales.identifier) {
      validateField('identifier');
    }
    setOldValues({ identifier: values.identifier });
    props.setError('');
  }, [values.identifier]);
};

const ForgotPasswordForm: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { forgotInput = '' } = useSelector(
    (state: RootState) => state.loginModal
  );
  const checkNumber: any = forgotInput;
  const [isNumber, setIsNumber] = useState(
    forgotInput ? !isNaN(checkNumber) : false
  );

  const showLoginBlock = (e: any) => {
    e?.preventDefault();
    dispatch(setForgotOtpCheck(false));
    dispatch(setForgotData(''));
    dispatch(showLogin());
    dispatch(hideForgot());
  };

  const showOtpBlock = () => {
    dispatch(hideForgot());
    dispatch(showOtp());
  };

  const validationSchema = () => {
    const validation = isNumber
      ? {
          identifier: yup
            .string()
            .trim()
            .required('This Field is required')
            .matches(phoneRegex, 'Phone number is not valid')
            .test(
              'len',
              'Phone Number Must be exactly 10 characters',
              (val: any) => {
                return val?.length === 10;
              }
            )
            .nullable(),
        }
      : {
          identifier: yup
            .string()
            .trim()
            .required('This Field is required')
            .matches(email, 'Invalid email'),
        };

    const formModelSchema = yup.object({
      ...validation,
    });

    return formModelSchema;
  };

  const handleApiSuccessRes = (data: any, formData: any) => {
    setLoading(false);
    if (data.code == 200) {
      dispatch(setLoginOtpCheck(false));
      dispatch(setForgotOtpCheck(true));
      dispatch(
        setForgotData(
          isNumber ? Number(formData.identifier) : formData.identifier
        )
      );
      showOtpBlock();
    } else {
      setLoading(false);
      setError(data.message || 'Something went wrong!!');
    }
  };
  const handleApiErrorRes = (error: any) => {
    setLoading(false);
    setError(error.message || 'Something went wrong!!');
  };

  return (
    <div className={styles['register-account']}>
      <div
        id="forgot_password_popup_wrapper"
        className={styles['forgot_password-section']}
      >
        <Formik
          initialValues={{
            identifier: forgotInput || '',
            type: 'resetPassword',
          }}
          validateOnBlur={false}
          validateOnChange={false}
          onSubmit={(formData) => {
            setLoading(true);
            if (isNumber) {
              return userService
                .loginWithOtp({
                  telephone: Number(formData.identifier),
                  type: 'resetPassword',
                })
                .then((data) => {
                  handleApiSuccessRes(data, formData);
                })
                .catch((error) => {
                  handleApiErrorRes(error);
                });
            } else {
              return userService
                .forgotWithEmail({
                  email: formData.identifier,
                  type: 'resetPassword',
                })
                .then((data) => {
                  handleApiSuccessRes(data, formData);
                })
                .catch((error) => {
                  handleApiErrorRes(error);
                });
            }
          }}
          validationSchema={validationSchema}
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
                Forgot Password?
                {/* <p className={styles['help-center']}>To Initiate Return</p> */}
                <p>
                  Reset your password by entering your mobile number or email id
                </p>
                <p
                  id="message"
                  className={`${styles['cart_error']} ${styles['warning']} `}
                  style={{ display: 'block', color: 'red' }}
                >
                  {error}
                </p>
              </div>
              <div
                className={`${styles['box']} ${styles['field']} ${values.identifier ? styles['field--not-empty'] : ''}`}
              >
                <label
                  className={`${styles['field__label']} ${styles['label1']}`}
                >
                  Email Id/Mobile No
                </label>
                <Field
                  type="text"
                  maxLength={isNumber ? 10 : 100}
                  onChange={(e: any) => {
                    const val = e.target.value;
                    if (!isNaN(val.charAt(0))) {
                      setIsNumber(true);
                      const numericValue = val.replace(/[^0-9]/g, '');
                      handleChange('identifier')(numericValue);
                    } else {
                      setIsNumber(false);
                      handleChange('identifier')(val);
                    }
                  }}
                  placeholder="Email Id/Mobile No"
                  name="identifier"
                  className={`${styles['field__input']}`}
                  id="identifier"
                />
                {errors.identifier && touched.identifier && (
                  <p
                    id="reg_form_mobile"
                    className={`${styles['error-block']} ${styles['small']}`}
                  >
                    {errors.identifier}
                  </p>
                )}
              </div>
              <div className={styles['signup-block']}>
                <WsButton
                  type="submit"
                  // name="login_submit_btn"
                  className={styles['sign-btn']}
                  id="login_submit_btn"
                  isLoading={loading}
                >
                  {/* <i className={styles['loader']}>
                    <WsStaticImage
                      src={'/images/spinner-solid.png'}
                      alt="loader"
                      width={16}
                      height={16}
                    />
                  </i> */}
                  Send Otp
                </WsButton>
                <p>
                  Continue to
                  <a onClick={showLoginBlock}>Sign in</a>
                </p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
