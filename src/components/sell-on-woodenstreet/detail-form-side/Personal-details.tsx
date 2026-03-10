import { Field } from 'formik';
import React from 'react';
import styles from './style.module.scss';

interface Props {
  errors: any;
  touched: any;
  setFieldValue: any;
}

const PersonalDetailsForm: React.FC<Props> = ({
  errors,
  touched,
  setFieldValue,
}) => {
  return (
    <div>
      <h3 className={styles['form-title']}>Personal Details</h3>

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
          <p className={styles.errorMsg}>Please provide your first name.</p>
        )}
      </div>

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
          <p className={styles.errorMsg}>Please provide your last name.</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          id="email"
          name="email"
          type="email"
          placeholder="E-Mail *"
          className={`${styles['form-control']} ${errors.email && touched.email ? styles['text-error'] : ''}`}
        />
        {errors.email && touched.email && (
          <p className={styles.errorMsg}>Please provide your valid email.</p>
        )}
      </div>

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
  );
};

export default PersonalDetailsForm;
