import { Button } from "@/components/ui/button";
import { Field } from 'formik';
import React from 'react';
import styles from './style.module.scss';
interface BillingAddressProps {
  errors: any;
  touched: any;
  handleChange: any;
  handleUpdate: any;
  getCityAndState: any;
}

const BillingForm: React.FC<BillingAddressProps> = ({
  errors,
  touched,
  handleChange,
  handleUpdate,
  getCityAndState,
}) => {
  const billingAddressFields = [
    'billingName',
    'billingTelephone',
    'billingPincode',
    'billingSociety',
    'billingArea',
    'billingLandmark',
    'billingCity',
    'billingState',
  ];

  const isUpdateDisable = () => {
    if (
      !billingAddressFields.some((i) => Object.keys(touched).includes(i)) ||
      billingAddressFields.some((i) => Object.keys(errors).includes(i))
    ) {
      return true;
    }
    return false;
  };
  return (
    <div
      className={`${styles['billing-address-section']} ${styles['billing-address-modal']} px-4 pt-5 md:px-0 md:pt-0`}
    >
      {/* <h3 className={styles['address-head']}>Billing address</h3> */}
      <div className={styles['leftcontent']}>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Full Name <span>*</span>
          </label>
          <Field
            type="text"
            placeholder="Name*"
            name="billingName"
            className={`${styles['field__input']}`}
            id="register_billingName"
          />
          {errors.billingName && touched.billingName && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingName}
            </p>
          )}
        </div>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Email <span>*</span>
          </label>
          <Field
            autoComplete=""
            type="email"
            id="register_email"
            placeholder="Email Address*"
            name="email"
            className={`${styles['field__input']}`}
            maxLength={100}
            disabled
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
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Mobile No. <span>*</span>
          </label>
          <Field
            type="text"
            maxLength={10}
            onChange={(e: any) => {
              const text = e.target.value;
              const numericValue = text.replace(/[^0-9]/g, '');
              handleChange('billingTelephone')(numericValue);
            }}
            placeholder="Mobile No.*"
            name="billingTelephone"
            className={`${styles['field__input']}`}
            id="billingTelephone"
          />
          {errors.billingTelephone && touched.billingTelephone && (
            <p
              id="reg_form_billingTelephone"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingTelephone}
            </p>
          )}
        </div>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Postal Code <span>*</span>
          </label>
          <Field
            type="text"
            maxLength={6}
            onChange={(e: any) => {
              const text = e.target.value;
              const numericValue = text.replace(/[^0-9]/g, '');
              getCityAndState(numericValue, 'billing');
              handleChange('billingPincode')(numericValue);
            }}
            placeholder="Pin Code*"
            name="billingPincode"
            className={`${styles['field__input']}`}
            id="telephone"
          />
          {errors.billingPincode && touched.billingPincode && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingPincode}
            </p>
          )}
        </div>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}></label>
          <div className="flex justify-between items-center w-full">
            <div className="wdCol-lg-6 wdCol-md-6 wdCol-6 max-w-[49%]">
              <Field
                type="text"
                placeholder="City"
                name="billingCity"
                className={`${styles['field__input']}`}
                id="register_billingCity"
                maxLength={100}
              />
              {errors.billingCity && touched.billingCity && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.billingCity}
                </p>
              )}
            </div>
            <div className="wdCol-lg-6 wdCol-md-6 wdCol-6 max-w-[49%]">
              <Field
                type="text"
                placeholder="State"
                name="billingState"
                className={`${styles['field__input']}`}
                id="register_billingState"
                maxLength={100}
                disabled
              />
              {errors.billingState && touched.billingState && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.billingState}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Society Address <span>*</span>
          </label>
          <Field
            type="text"
            placeholder="Flat, House no., Building, Company, Apartment*"
            name="billingSociety"
            className={`${styles['field__input']}`}
            id="register_billingSociety"
          />
          {errors.billingSociety && touched.billingSociety && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingSociety}
            </p>
          )}
        </div>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Area Address<span>*</span>
          </label>
          <Field
            type="text"
            placeholder="Area, Street, Sector, Village*"
            name="billingArea"
            className={`${styles['field__input']}`}
            id="register_billingArea"
          />
          {errors.billingArea && touched.billingArea && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingArea}
            </p>
          )}
        </div>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Landmark
          </label>
          <Field
            type="text"
            placeholder="Landmark"
            name="billingLandmark"
            className={`${styles['field__input']}`}
            id="register_billingLandmark"
          />
          {errors.billingLandmark && touched.billingLandmark && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.billingLandmark}
            </p>
          )}
        </div>

        <Button
          onClick={handleUpdate}
          disabled={isUpdateDisable()}
          variant='ws'
          type="button"
          className="mt-5 md:mt-2 md:w-28"
        >
          UPDATE
        </Button>
      </div>
    </div>
  );
};

export default BillingForm;
