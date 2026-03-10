import { useGooglePlacesAutocomplete } from '@/hooks/useGooglePlacesAutocomplete';
import { AppDispatch } from '@/store';
import { isUserAlreadyPresent } from '@/store/features/commonSlice';
import { getLiftOptions } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import { Field } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import styles from './style.module.scss';
const WsTooltip = dynamic(import('@/components/common/WsTooltip'), {
  ssr: false,
});
const WsSelect = dynamic(import('@/components/common/WsSelect'), {
  ssr: false,
});

interface DeliveryBillingAddressProps {
  errors: any;
  touched: any;
  isContinued: boolean;
  values: any;
  handleChange: any;
  getCityAndState: any;
  getPriceDetails: any;
  isUserAuthorized: any;
  setFieldValue: any;
}

const DeliveryBillingAddress: React.FC<DeliveryBillingAddressProps> = ({
  errors,
  touched,
  isContinued,
  values,
  handleChange,
  getCityAndState,
  getPriceDetails,
  isUserAuthorized,
  setFieldValue,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [disabled, setDisabled] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState<any>({
    password: false,
    confirmPassword: false,
  });
  const isMobile = useMediaQuery('(max-width: 768px)');
  const handleShowHidePassword = (field: any) => {
    setIsShowPassword({ ...isShowPassword, [field]: !isShowPassword[field] });
  };

  const {
    results: shippingResults,
    loading: shippingLoading,
    handleKeyUp: handleShippingKeyUp,
    handleSelect: handleShippingSelect,
    containerRef: containerRefShipping
  } = useGooglePlacesAutocomplete(values.pincode, (desc) => {
    setFieldValue('area', desc);
  });

  const {
    results: billingResults,
    loading: billingLoading,
    handleKeyUp: handleBillingKeyUp,
    handleSelect: handleBillingSelect,
    containerRef: containerRefBilling

  } = useGooglePlacesAutocomplete(values.billingPincode, (desc) => {
    setFieldValue('billingArea', desc);
  });







  const handleSelect = (selectedValues: string | string[]) => {
    handleChange('floor')(selectedValues);

    getPriceDetails(
      selectedValues,
      values.serviceLiftAvailable,
      values.pincode
    );
  };
  const checkDisable = () => {
    if (values.telephone?.length > 9) {
      dispatch(isUserAlreadyPresent(values.telephone)).then((response: any) => {
        if (values.createAccount) setFieldValue('createAccount', false);
        if (values.password || values.confirmPassword) {
          handleChange('password')('');
          handleChange('confirmPassword')('');
        }
        setDisabled(
          response.payload?.code == 200 &&
          Object.keys(response.payload?.data?.user).length != 0
        );
      });
    } else setDisabled(false);
  };



  useEffect(() => {
    checkDisable();
  }, [values.telephone]);
  return (
    <div className={`${styles['price-detail']} ${styles['billing-address']}`}>
      <div className={styles['title-top']}>
        <h2>Delivery & Billing Address</h2>
      </div>
      <div
        className={`${styles['shipping-address-new']} ${isContinued || isUserAuthorized ? styles['form-d-block'] : styles['form-d-none']} ${isMobile ? '!py-0' : ''}`}
      >
        <div className={styles['leftcontent']}>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Full Name <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Email <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Mobile No. <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          {values.isAlternateTelephone == 'false' && (
            <div
              className={`${styles['input-group']} ${styles['input-group-add-no']}`}
            >
              <label className={styles['field__label']}></label>
              <div className={styles['input-field-right']}>
                <div
                  className={styles['add-number-link']}
                  onClick={() => handleChange('isAlternateTelephone')('true')}
                >
                  + Add Alternate Phone Number
                </div>
              </div>
            </div>
          )}
          {(isMobile || isUserAuthorized) &&
            values.isAlternateTelephone == 'true' && (
              <div className={styles['input-group']}>
                <label className={styles['field__label']}>
                  Alternate Mobile No <span></span>
                </label>
                <div className={styles['input-field-right']}>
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
              </div>
            )}
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Postal Code <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
              <Field
                type="text"
                maxLength={6}
                onChange={(e: any) => {
                  const text = e.target.value;
                  const numericValue = text.replace(/[^0-9]/g, '');
                  numericValue.length === 6 &&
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Society Address<span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Area Address <span>*</span>
            </label>
            <div className={styles['input-field-right']} ref={containerRefShipping}>
              <Field
                type="text"
                placeholder="Area, Street, Sector, Village*"
                name="area"
                className={`${styles['field__input']}`}
                id="register_area"
                onKeyUp={handleShippingKeyUp}

              />
              {errors.area && touched.area && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.area}
                </p>
              )}
              {shippingResults.length > 0 && (
                <ul className="absolute z-10 w-50 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto">
                  {shippingResults.map((result, index) => (
                    <li
                      key={index}
                      className="p-3 cursor-pointer hover:bg-gray-100"
                      onClick={() => handleShippingSelect(result.description)}
                    >
                      {result.description}
                    </li>
                  ))}
                </ul>
              )}
              {shippingLoading && <p>Loading...</p>}
            </div>
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>Landmark</label>
            <div className={styles['input-field-right']}>
              <Field
                type="text"
                placeholder="Landmark (optional)"
                name="landmark"
                className={`${styles['field__input']}`}
                id="register_landmark"
              />


            </div>
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}></label>
            <div className={styles['input-field-right']}>
              <div className="wdRow">
                <div className="wdCol-lg-6 wdCol-md-6 wdCol-6">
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
                <div className="wdCol-lg-6 wdCol-md-6 wdCol-6">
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
          </div>
          <div
            className={`${styles['input-group']} ${styles['service-lift-group']}`}
          >
            <label className={styles['field__label']}>
              <div className={styles['label-service-lift']}>
                <WsTooltip
                  position="top"
                  tooltipClassName={styles['service-tooltip']}
                  content={
                    <>
                      <p>
                        {' '}
                        <strong>Note : </strong> In case, the service lift is
                        not available or the product cannot be accommodated in
                        the lift, then extra charges will be applicable per
                        floor at the time of delivery.
                      </p>
                    </>
                  }
                >
                  Service Lift <i className={styles['i-tool']}>i</i>
                </WsTooltip>
              </div>
            </label>
            <div className={styles['input-field-right']}>
              <div className={styles['address-optionbx']}>
                <div className="wdRow">
                  <div className="wdCol-lg-6 wdCol-md-12">
                    <div className={styles['service-form_right']}>
                      <label className={styles['field__label']}>
                        <WsTooltip
                          position="top"
                          tooltipClassName={styles['service-tooltip']}
                          content={
                            <>
                              <p>
                                {' '}
                                <strong>Note : </strong> In case, the service
                                lift is not available or the product cannot be
                                accommodated in the lift, then extra charges
                                will be applicable per floor at the time of
                                delivery.
                              </p>
                            </>
                          }
                        >
                          Service Lift <i className={styles['i-tool']}>i</i>
                        </WsTooltip>
                      </label>
                    </div>
                    <div className={styles['form_right']}>
                      <label className="filter-label-radio radio-md">
                        <Field
                          type="radio"
                          id="radiobutton"
                          className="PriceRange"
                          name="serviceLiftAvailable"
                          value={'available'}
                          onChange={(e: any) => {
                            handleChange('serviceLiftAvailable')(e);
                            getPriceDetails(
                              values.floor,
                              e.target.defaultValue,
                              values.pincode
                            );
                          }}
                        />
                        <span className="checkmarkbtn" title="radiobutton">
                          Available
                        </span>
                      </label>
                    </div>
                    <div className={styles['form_right']}>
                      <label className="filter-label-radio radio-md">
                        <div className={styles['form_right']}>
                          <label className="filter-label-radio radio-md">
                            <Field
                              type="radio"
                              id="radiobutton"
                              className="PriceRange"
                              name="serviceLiftAvailable"
                              value={'not-available'}
                              onChange={(e: any) => {
                                handleChange('serviceLiftAvailable')(e);
                                handleChange('floor')({ target: { value: 1 } });
                                getPriceDetails(
                                  1,
                                  e.target.defaultValue,
                                  values.pincode
                                );
                              }}
                            />
                            <span className="checkmarkbtn" title="radiobutton">
                              Unavailable
                            </span>
                          </label>
                        </div>
                      </label>
                    </div>
                    <div
                      className={`${styles['select-floor']} ${values.serviceLiftAvailable == 'available' ? styles['form-d-none'] : styles['form-d-block']}`}
                    >
                      <div className="select-box">
                        <WsSelect
                          options={getLiftOptions()}
                          onSelect={handleSelect}
                          initialValue={`${values.floor || 1}`}
                          label="Select Floor"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles['input-group']} ${styles['mb-0']}`}>
            <label className={styles['field__label']}></label>
            <div className={styles['input-field-right']}>
              <div className={styles['address-optionbx']}>
                <div className={styles['checkbox-group']}>
                  <div className="check-field check-field-left">
                    <label htmlFor="checkbox">
                      Billing address is same as the Shipping address{' '}
                    </label>
                    <Field
                      type="checkbox"
                      name="sameBillingAddress"
                      className="combo_checkbox"
                      id="flexCheckDefault"
                      onChange={(e: any) => {
                        handleChange('sameBillingAddress')(e);
                        [
                          // 'billingName',
                          'billingTelephone',
                          'billingPincode',
                          'billingSociety',
                          'billingArea',
                          'billingLandmark',
                          'billingCity',
                          'billingState',
                        ].map((v) => handleChange(v)(''));
                        if (!e.target.checked)
                          handleChange('billingName')(values.firstname);
                        else handleChange('billingName')('');
                      }}
                    />
                    {errors.sameBillingAddress &&
                      touched.sameBillingAddress && (
                        <p
                          id="reg_form_mobile"
                          className={`${styles['error-block']} ${styles['small']}`}
                        >
                          {errors.sameBillingAddress}
                        </p>
                      )}
                    <span className="checkbox"></span>
                  </div>
                </div>
                <div className={styles['checkbox-group']}>
                  <div className="check-field check-field-left">
                    <label htmlFor="checkbox2">
                      If you want create account with the same details ?
                    </label>

                    <Field
                      type="checkbox"
                      name="createAccount"
                      disabled={disabled}
                      onChange={(e: Event) => {
                        handleChange('createAccount')(e);
                        handleChange('password')('');
                        handleChange('confirmPassword')('');
                      }}
                      className="combo_checkbox"
                      id="flexCheckDefault"
                    />
                    {errors.createAccount && touched.createAccount && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.createAccount}
                      </p>
                    )}
                    {/* {disabled && (<p id="reg_form_mobile"className={`${styles['error-block']} ${styles['small']}`}>User Already Exits</p>)} */}
                    <span className="checkbox"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`register-account-block ${!values.createAccount ? styles['form-d-none'] : styles['form-d-block']}`}
            id="register_account_password_div"
          >
            <div className={styles['input-group']}>
              <label className={styles['field__label']}>Password</label>
              <div className={styles['input-field-right']}>
                <div className={styles['password-input-field']}>
                  <Field
                    autoComplete="new-password"
                    type={isShowPassword.password ? 'text' : 'password'}
                    placeholder="Password*"
                    name="password"
                    maxLength={20}
                    id="register_password"
                    className={`${styles['field__input']}`}
                  />

                  <span
                    className={`${styles['show-hide']}`}
                    onClick={() => handleShowHidePassword('password')}
                  >
                    {isShowPassword.password ? 'Hide' : 'Show'}
                  </span>
                </div>
                {errors.password && touched.password && (
                  <p
                    id="reg_form_email"
                    className={`${styles['error-block']} ${styles['small']}`}
                  >
                    {errors.password}
                  </p>
                )}
              </div>
            </div>
            <div className={styles['input-group']}>
              <label className={styles['field__label']}>Confirm Password</label>
              <div className={styles['input-field-right']}>
                <div className={styles['password-input-field']}>
                  <Field
                    autoComplete="new-password"
                    type={isShowPassword.confirmPassword ? 'text' : 'password'}
                    placeholder="Confirm Password*"
                    name="confirmPassword"
                    maxLength={20}
                    id="register_password"
                    className={`${styles['field__input']}`}
                  />

                  <span
                    className={`${styles['show-hide']}`}
                    onClick={() => handleShowHidePassword('confirmPassword')}
                  >
                    {isShowPassword.confirmPassword ? 'Hide' : 'Show'}
                  </span>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <p
                    id="reg_form_email"
                    className={`${styles['error-block']} ${styles['small']}`}
                  >
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${styles['shipping-address-new']} ${styles['add-billing-address']} ${!values.sameBillingAddress ? styles['form-d-block'] : styles['form-d-none']}`} //${styles['d-none-sm']}
      >
        <h3 className={styles['address-head']}>Add billing address</h3>
        <div className={styles['leftcontent']}>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Full Name <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Email <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Mobile No. <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Postal Code <span>*</span>
            </label>
            <div className={styles['input-field-right']}>
              <Field
                type="text"
                maxLength={6}
                onChange={(e: any) => {
                  const text = e.target.value;
                  const numericValue = text.replace(/[^0-9]/g, '');
                  numericValue.length === 6 &&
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Society Address<span>*</span>
            </label>
            <div className={styles['input-field-right']}>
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>
              Area Address <span>*</span>
            </label>
            <div
              className={styles['input-field-right']}
              ref={containerRefBilling}
            >
              <Field
                type="text"
                placeholder="Area, Street, Sector, Village*"
                name="billingArea"
                className={`${styles['field__input']}`}
                id="register_billingArea"
                onKeyUp={handleBillingKeyUp}
              />
              {errors.billingArea && touched.billingArea && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.billingArea}
                </p>
              )}
              {billingResults.length > 0 && (
                <ul className="absolute z-10 w-50 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto">
                  {billingResults.map((result, index) => (
                    <li
                      key={index}
                      className="p-3 cursor-pointer hover:bg-gray-100"
                      onClick={() => handleBillingSelect(result.description)}
                    >
                      {result.description}
                    </li>
                  ))}
                </ul>
              )}
              {billingLoading && <p>Loading...</p>}
            </div>
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}>Landmark</label>
            <div className={styles['input-field-right']}>
              <Field
                type="text"
                placeholder="Landmark (optional)"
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
          </div>
          <div className={styles['input-group']}>
            <label className={styles['field__label']}></label>
            <div className={styles['input-field-right']}>
              <div className="wdRow">
                <div className="wdCol-lg-6 wdCol-md-6 wdCol-6">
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
                <div className="wdCol-lg-6 wdCol-md-6 wdCol-6">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryBillingAddress;
