import { Button } from "@/components/ui/button";
import { Field } from 'formik';
import React from 'react';
import styles from './style.module.scss';
interface ShippingAddressProps {
  errors: any;
  touched: any;
  handleChange: any;
  values: any;
  handleUpdate: any;
  getCityAndState: any;
}

const ShippingForm: React.FC<ShippingAddressProps> = ({
  errors,
  touched,
  handleChange,
  values,
  handleUpdate,
  getCityAndState,
}) => {
  const shippingAddressFields = [
    'deliveryName',
    'email',
    'pincode',
    'society',
    'area',
    'landmark',
    'city',
    'state',
    'isAlternateTelephone',
    'alternateTelephone',
  ];

  const isUpdateDisable = () => {
    if (
      !shippingAddressFields.some((i) => Object.keys(touched).includes(i)) ||
      shippingAddressFields.some((i) => Object.keys(errors).includes(i))
    ) {
      return true;
    }
    return false;
  };

  return (
    <div
      className={`${styles['billing-address-section']} ${styles['billing-address-modal']} px-4 pt-5 md:px-0 md:pt-0`}
    >
      {/* <h3 className={styles['address-head']}>Shipping address</h3> */}
      <div className={styles['leftcontent']}>
        <div className={styles['input-group']}>
          <label className={styles['field__label']}>
            Full Name <span>*</span>
          </label>
          <Field
            type="text"
            placeholder="Full Name*"
            name="deliveryName"
            maxLength={100}
            className={`${styles['field__input']}`}
            id="register_deliveryName"
          />
          {errors.deliveryName && touched.deliveryName && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.deliveryName}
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
              handleChange('telephone')(numericValue);
            }}
            placeholder="Mobile No.*"
            name="telephone"
            className={`${styles['field__input']}`}
            id="telephone"
            disabled
          />
        </div>

        {values.isAlternateTelephone == 'true' ? (
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              <span></span>
            </label>
            <Field
              type="text"
              maxLength={10}
              onChange={(e: any) => {
                const text = e.target.value;
                const numericValue = text.replace(/[^0-9]/g, '');
                handleChange('alternateTelephone')(numericValue);
              }}
              placeholder="Alternate Mobile No."
              name="alternateTelephone"
              className={`${styles['field__input']}`}
              id="alternateTelephone"
            />
          </div>
        ) : (
          <div
            className={`${styles['input-group']} ${styles['input-group-add-no']}`}
          >
            <div
              className={styles['add-number-link']}
              onClick={() => handleChange('isAlternateTelephone')('true')}
            >
              + Add Alternate Phone Number
            </div>
          </div>
        )}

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
              getCityAndState(numericValue, 'delivery');
              handleChange('pincode')(numericValue);
            }}
            placeholder="Pin Code*"
            name="pincode"
            className={`${styles['field__input']}`}
            id="telephone"
          />
          {errors.pincode && touched.pincode && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.pincode}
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
                name="city"
                className={`${styles['field__input']}`}
                id="register_city"
                maxLength={100}
              />
              {errors.city && touched.city && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.city}
                </p>
              )}
            </div>
            <div className="wdCol-lg-6 wdCol-md-6 wdCol-6 max-w-[49%]">
              <Field
                type="text"
                placeholder="State"
                name="state"
                className={`${styles['field__input']}`}
                id="register_state"
                maxLength={100}
                disabled
              />
              {errors.state && touched.state && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.state}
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
            name="society"
            className={`${styles['field__input']}`}
            id="register_society"
          />
          {errors.society && touched.society && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.society}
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
            name="area"
            className={`${styles['field__input']}`}
            id="register_area"
          />
          {errors.area && touched.area && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.area}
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
            name="landmark"
            className={`${styles['field__input']}`}
            id="register_landmark"
          />
          {/* {errors.landmark && touched.landmark && (
            <p
              id="reg_form_mobile"
              className={`${styles['error-block']} ${styles['small']}`}
            >
              {errors.landmark}
            </p>
          )} */}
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

export default ShippingForm;
