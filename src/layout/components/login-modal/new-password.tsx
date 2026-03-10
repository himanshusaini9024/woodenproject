import React, { useEffect, useState } from 'react';
import * as yup from 'yup';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import { AppDispatch, RootState } from '@/store';
import { useDispatch, useSelector } from 'react-redux';
import { Field, Form, Formik, useFormikContext } from 'formik';
import { resetCustomerPassword } from '@/store/features/customerSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import {
  hideNewPassword,
  setNewPasswordData,
  setShowForgotSuccessMessage,
  showLogin,
} from '@/store/features/loginSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
interface Props {
  isMobile: boolean;
  // Define the props for your component here
}
const ValidateFields = (props: any) => {
  const [oldVales, setOldValues] = useState({
    confirmPassword: '',
    password: '',
  });
  const { values, validateField }: { values: any; validateField: any } =
    useFormikContext();
  useEffect(() => {
    if (
      values.confirmPassword &&
      values.confirmPassword != oldVales.confirmPassword
    ) {
      validateField('confirmPassword');
    }
    if (values.password && values.password != oldVales.password) {
      validateField('password');
    }
    setOldValues({
      confirmPassword: values.confirmPassword,
      password: values.password,
    });
    props.setError('');
  }, [values.confirmPassword, values.password]);
};

const NewPassword: React.FC<Props> = ({ isMobile }) => {
  const [error, setError] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(true);
  const { newPasswordData } = useSelector(
    (state: RootState) => state.loginModal
  );
  const [isShowPassword, setIsShowPassword] = useState<{
    [key: string]: any;
  }>({
    password: false,
    confirmPassword: false,
  });
  useEffect(() => {
    setTimeout(() => setShowMessage(false), 3000);
  }, []);
  const handleShowHidePassword = (type: string) => {
    setIsShowPassword({ ...isShowPassword, [type]: !isShowPassword[type] });
  };
  const showLoginBlock = () => {
    dispatch(setNewPasswordData({}));
    dispatch(setShowForgotSuccessMessage(false));
    dispatch(hideNewPassword());
    dispatch(showLogin());
  };

  return (
    <div
      id="create_new_password_popup_wrapper"
      className={styles['new_password_popup-section']}
    >
      <Formik
        initialValues={{
          password: '',
          confirmPassword: '',
        }}
        validateOnBlur={false}
        validateOnChange={false}
        onSubmit={(formData, { resetForm }) => {
          setLoading(true);
          const post = {
            customer_id: newPasswordData?.customer_id,
            password: formData.password,
          };
          dispatch(resetCustomerPassword(post))
            .then((res) => {
              setLoading(false);
              if (res?.payload?.code == 200) {
                dispatch(setNewPasswordData({}));
                dispatch(setShowForgotSuccessMessage(true));
                dispatch(hideNewPassword());
                dispatch(showLogin());
                resetForm();
              } else {
                setLoading(false);
                setError(res?.payload?.message || 'Something went wrong!!');
              }
            })
            .catch((error) => {
              setLoading(false);
              setError(error.message || 'Something went wrong!!');
            });
        }}
        validationSchema={yup.object({
          password: yup.string().trim().required('This field is required'),
          confirmPassword: yup
            .string()
            .trim()
            .required('This field is required')
            .oneOf([yup.ref('password')], 'Passwords does not match.'),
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
              <h3 className={styles['login-head']}>Reset Your Password</h3>
              <p>Create New Password For login your Account</p>
              {showMessage && (
                <p
                  id="password_message"
                  className="cart_error warning"
                  style={{ color: 'green' }}
                >
                  Your OTP has has verified successfully, Now you can Create New
                  Password.
                </p>
              )}
              <p
                id="message"
                className={`${styles['cart_error']} ${styles['warning']} `}
                style={{ display: 'block', color: 'red' }}
              >
                {error}
              </p>
            </div>
            <input
              type="hidden"
              name="pagesource"
              className={`${styles['register_pagesource']}`}
              value="onload"
            />
            <div
              className={`${styles['box']} ${styles['field']} ${values.password ? styles['field--not-empty'] : ''}`}
              id="pass"
            >
              <label className={`${styles['field__label']}`}>
                {' '}
                Enter Your Password :
              </label>
              <Field
                autoComplete="new-password"
                type={isShowPassword.password ? 'text' : 'password'}
                maxLength={20}
                id="password"
                className={`${styles['field__input']}`}
                placeholder="Enter Your Password"
                name="password"
              />
              <span onClick={() => handleShowHidePassword('password')}>
                {isShowPassword.password ? 'Hide' : 'Show'}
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

            <div
              className={`${styles['box']} ${styles['field']} ${values.confirmPassword ? styles['field--not-empty'] : ''}`}
              id="pass"
            >
              <label className={`${styles['field__label']}`}>
                Re-Enter Your Password :
              </label>
              <Field
                autoComplete="new-password"
                type={isShowPassword.confirmPassword ? 'text' : 'password'}
                maxLength={20}
                id="confirmPassword"
                className={`${styles['field__input']}`}
                placeholder="Re-Enter Your Password"
                name="confirmPassword"
              />
              <span onClick={() => handleShowHidePassword('confirmPassword')}>
                {isShowPassword.confirmPassword ? 'Hide' : 'Show'}
              </span>
              {errors.confirmPassword && touched.confirmPassword && (
                <p
                  id="reg_form_email"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.confirmPassword}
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
                <i className={styles['loader']}>
                  <WsStaticImage
                    src={'/images/spinner-solid.png'}
                    alt="loader"
                    width={16}
                    height={16}
                  />
                </i>
                Create Password
              </WsButton>
            </div>
            {isMobile && (
              <div className={styles['signup-block']}>
                <WsButton
                  type="button"
                  className={`${styles['sign-btn-border']} ${styles['mb-35']}`}
                  onClick={showLoginBlock}
                >
                  {/* <i className={styles['loader']}>
                    <WsStaticImage
                      src={'/images/spinner-solid.png'}
                      alt="loader"
                      width={16}
                      height={16}
                    />
                  </i> */}
                  Login
                </WsButton>
              </div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default NewPassword;
