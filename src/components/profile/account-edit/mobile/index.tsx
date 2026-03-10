import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import {
  getCustomerDetail,
  getCustomerDetails,
  updateCustomerDetails,
  updateCustomerPassword,
} from '@/store/features/customerSlice';
import { phoneRegex } from '@/utils/commonValidations';
import { trackEvent, trackWebengageUser } from '@/utils/webEngage';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

const validationSchema = yup.object().shape({
  firstname: yup
    .string()
    .trim()
    .required(' ')
    .matches(/^[a-zA-Z. ]+$/, 'Please Enter Valid First Name'),
  lastname: yup
    .string()
    .trim()
    .required(' ')
    .matches(/^[a-zA-Z. ]+$/, 'Please Enter Valid Last Name'),
  // email: yup.string().trim().matches(email, 'Invalid email').required(' '),
  telephone: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
});

const validationPWDSchema = yup.object().shape({
  password: yup
    .string()
    .trim()
    .required('Enter Password Must be between 6 to 20 character')
    .min(6, 'Enter Password Must be between 6 to 20 character')
    .max(20, 'Enter Password Must be between 6 to 20 character'),

  confirmPassword: yup
    .string()
    .trim()
    .required('Please Enter Confirm Password')
    .test('passwords-match', 'Passwords must match', function (value) {
      return this.parent.password === value;
    }),
});

interface Props {
  handleshow?: () => void;
}

const AccountEditMobile: React.FC<Props> = ({ handleshow }) => {
  const initialValue = {
    customer_id: 0,
    firstname: '',
    lastname: '',
    email: '',
    telephone: '',
  };

  const [error, setError] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const customer = useSelector(getCustomerDetails);
  const [editPersonal, setEditPersonal] = useState(false);
  const [editPassword, setEditPassword] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [initialValues, setInitialValues] = useState(initialValue);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);

  useEffect(() => {
    dispatch(getCustomerDetail());
  }, []);
  useEffect(() => {
    setCustomerDetail();
  }, [customer]);
  const setCustomerDetail = () => {
    if (customer?.email || customer?.telephone) {
      const { customer_id, email, telephone, firstname, lastname } = customer;
      const initialValue = {
        email,
        customer_id,
        telephone,
        firstname,
        lastname,
      };
      setInitialValues(initialValue);
    }
  };
  const handleShowHidePassword = () => {
    setIsShowPassword(!isShowPassword);
  };
  const handleShowHideConfirmPassword = () => {
    setIsShowConfirmPassword(!isShowConfirmPassword);
  };
  const handleEditPersonal = (e: any) => {
    e.preventDefault();
    setLoading(false);
    setEditPassword(false);
    setEditPersonal(!editPersonal);
  };
  const handleEditPassword = (e: any) => {
    e.preventDefault();
    setLoading(false);
    setEditPersonal(false);
    setEditPassword(!editPassword);
  };
  const onSubmit = (
    formData: any,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    setLoading(true);
    try {
      setSubmitting(false);
      const data = formData;
      delete data.email;
      dispatch(updateCustomerDetails(data))
        .then((res) => {
          if (res?.payload?.code == 200) {
            setEditPersonal(false);
            handleshow && handleshow();
            res?.payload?.message?.trim() !== '' &&
              toast.success(res.payload.message);
            if (typeof window.webengage !== 'undefined' && window.webengage) {
              trackWebengageUser({
                id: formData?.telephone,
                firstname: formData?.firstname,
                lastname: formData?.lastname,
                phone: formData?.telephone,
              });
              trackEvent('Profile Updated', {
                'FirstName': formData?.firstname,
                'LastName': formData?.lastname,
              });
            }
          } else setError(res?.payload?.message || 'Something went wrong!!');
        })
        .catch((error) => {
          setError(error.message || 'Something went wrong!!');
        });
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
  };

  const onPasswordSubmit = (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: {
      setSubmitting: (isSubmitting: boolean) => void;
      resetForm: () => void;
    }
  ) => {
    try {
      setLoading(true);
      const post = {
        customer_id: initialValues.customer_id,
        password: formData.password,
      };
      setSubmitting(false);
      dispatch(updateCustomerPassword(post))
        .then((res) => {
          if (res?.payload?.code == 200) {
            setEditPassword(false);
            handleshow && handleshow();
            toast.success(res.payload.message);
            resetForm();
          } else setError(res?.payload?.message || 'Something went wrong!!');

          if (typeof window.webengage !== 'undefined' && window.webengage) {
            trackEvent('Password updated', {
              'Status': true
            });
          }
        })
        .catch((error) => {
          setError(error.message || 'Something went wrong!!');
        });
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
  };

  return (
    <section className="myaccount-right">
      <div className={styles.orderSection}>
        <div className={styles.cardheader}>
          <div className={styles.leftside}>
            <span className={styles['menu-mobile-btn']}>
              <span onClick={handleshow}>
                <WsStaticImage
                  src="/images/account/back.svg"
                  alt="Back Arrow"
                  width={30}
                  height={30}
                />
              </span>
            </span>
            <h3>Edit Account</h3>
          </div>
        </div>
        <div className={styles.sectionprofile}>
          <div className={styles.sectionheader}>
            <h2>Personal Information</h2>
            <a className={styles.cancellink} onClick={handleEditPersonal}>
              {!editPersonal ? <>Edit</> : <>CANCEL</>}
            </a>
            <p
              id="message"
              className={`${styles['cart_error']} ${styles['warning']} `}
              style={{ display: 'block', color: 'red' }}
            >
              {error}
            </p>
          </div>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            enableReinitialize={true}
          >
            {({ errors, touched, handleChange }) => (
              <Form className={styles['form']}>
                <div className={styles['formgroup']}>
                  <label htmlFor="firstname">First Name</label>
                  <Field
                    type="text"
                    id="firstname"
                    name="firstname"
                    disabled={!editPersonal}
                    className={
                      errors.firstname &&
                      touched.firstname &&
                      styles['text-error']
                    }
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const str = text.replace(/[^a-zA-Z]/g, '');
                      handleChange('firstname')(str);
                    }}
                  />
                </div>
                <div className={styles['formgroup']}>
                  <label htmlFor="lastname">Last Name</label>
                  <Field
                    type="text"
                    id="lastname"
                    name="lastname"
                    disabled={!editPersonal}
                    className={
                      errors.lastname &&
                      touched.lastname &&
                      styles['text-error']
                    }
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const str = text.replace(/[^a-zA-Z]/g, '');
                      handleChange('lastname')(str);
                    }}
                  />
                </div>
                <div className={styles['formgroup']}>
                  <label htmlFor="email">Email Address</label>
                  <Field type="text" id="email" name="email" disabled={true} />
                </div>
                <div className={styles['formgroup']}>
                  <label htmlFor="telephone">Mobile Number</label>
                  <Field
                    type="text"
                    id="telephone"
                    name="telephone"
                    disabled={!editPersonal}
                    className={
                      errors.telephone &&
                      touched.telephone &&
                      styles['text-error']
                    }
                    maxLength={10}
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const numericValue = text.replace(/[^0-9]/g, '');
                      handleChange('telephone')(numericValue);
                    }}
                  />
                  {editPersonal && errors.telephone && touched.telephone && (
                    <p
                      id="reg_form_email"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.telephone}
                    </p>
                  )}
                </div>
                {editPersonal && (
                  <div className={styles.btngroup}>
                    <WsButton
                      type="submit"
                      className={styles['updatebutton']}
                      id="login_submit_btn"
                      disabled={loading || !editPersonal}
                    >
                      Save
                    </WsButton>
                    <button
                      type="reset"
                      className={styles.cancelbutton}
                      disabled={loading || !editPersonal}
                      onClick={handleEditPersonal}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
        <div className={styles.sectionprofile}>
          <div className={styles.sectionheader}>
            <h2>Password</h2>
            <a className={styles.cancellink} onClick={handleEditPassword}>
              {!editPassword ? <>Change</> : <>CANCEL</>}
            </a>
          </div>
          <Formik
            initialValues={{ confirmPassword: '', password: '' }}
            validationSchema={validationPWDSchema}
            onSubmit={onPasswordSubmit}
          >
            {({ values, handleChange, errors, touched }) => (
              <Form className={styles['form']}>
                <div className={`${styles['formgroup']} ${styles['box']}`}>
                  <label htmlFor="password">Password</label>
                  <Field
                    autoComplete="off"
                    id="password"
                    name="password"
                    value={values.password}
                    type={isShowPassword ? 'text' : 'password'}
                    disabled={!editPassword}
                    maxLength={20}
                    onChange={handleChange}
                    className={`${styles['field__input']} ${errors.password && touched.password ? styles['text-error'] : ''}`}
                  />
                  {editPassword && values.password.length > 0 && (
                    <span onClick={handleShowHidePassword}>
                      {isShowPassword ? 'Hide' : 'Show'}
                    </span>
                  )}
                  {editPassword && errors.password && touched.password && (
                    <p
                      id="reg_form_email"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.password}
                    </p>
                  )}
                </div>
                <div className={`${styles['formgroup']} ${styles['box']}`}>
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <Field
                    disabled={!editPassword}
                    autoComplete="off"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={values.confirmPassword}
                    type={isShowConfirmPassword ? 'text' : 'password'}
                    onChange={handleChange}
                    className={`${styles['field__input']} ${errors.confirmPassword && touched.confirmPassword ? styles['text-error'] : ''}`}
                    maxLength={20}
                  />
                  {editPassword && values.confirmPassword.length > 0 && (
                    <span onClick={handleShowHideConfirmPassword}>
                      {isShowConfirmPassword ? 'Hide' : 'Show'}
                    </span>
                  )}
                  {editPassword &&
                    errors.confirmPassword &&
                    touched.confirmPassword && (
                      <p
                        id="reg_form_email"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.confirmPassword}
                      </p>
                    )}
                </div>
                {editPassword && (
                  <div className={styles.btngroup}>
                    <WsButton
                      type="submit"
                      className={styles['updatebutton']}
                      disabled={loading || !editPassword}
                    >
                      Save
                    </WsButton>
                    <button
                      type="reset"
                      className={styles.cancelbutton}
                      onClick={handleEditPassword}
                      disabled={loading || !editPassword}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default AccountEditMobile;
