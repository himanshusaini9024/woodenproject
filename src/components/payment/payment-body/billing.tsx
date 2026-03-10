
import { AppDispatch } from '@/store';
import { setGuestDetails } from '@/store/features/guestSlice';
import { formatAddress } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import { Field } from 'formik';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import AddressForm from './address-form';
import AddressModal from './address-list';
import BillingForm from './billing-form';
import { ModalWrapper } from './modal-wrapper';
import styles from './style.module.scss';
import { useAddressHandling } from './useAddress';

type BillingProps = {
  customer_id: string;
  setAddress: (address: any) => void;
  setSameAddress: (same: boolean) => void;
  sameAddress: boolean;
  guestDetails: any;
  isUserAuthorized: boolean;
  addressList: any[];
  values: any;
  errors: any;
  touched: any;
  handleChange: (field: string) => (e: any) => void;
  getCityAndState: (pincode: string, type: string) => void;
  setGuestDetailPincode: (values: any) => void;
};

export default function Billing({
  customer_id,
  setAddress,
  setSameAddress,
  sameAddress,
  guestDetails,
  isUserAuthorized,
  addressList,
  values,
  errors,
  touched,
  handleChange,
  getCityAndState,
  setGuestDetailPincode,
}: BillingProps) {
  const dispatch = useDispatch<AppDispatch>();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [bilingModalOpen, setBilingModalOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(
    sameAddress
      ? guestDetails?.delivery_address_id
      : guestDetails?.billing_address_id || ''
  );
  const { addressFormModal, setAddressFormModal, handleAddressSubmit } =
    useAddressHandling(customer_id, setAddress);

  useEffect(() => {
    const billingId = sameAddress
      ? guestDetails?.delivery_address_id
      : guestDetails?.billing_address_id || guestDetails?.delivery_address_id;

    setSelectedAddressId(billingId);

    if (
      !guestDetails?.billing_address_id &&
      guestDetails?.delivery_address_id
    ) {
      const address = addressList?.find(
        (addr: any) => addr.address_id === guestDetails.delivery_address_id
      );
      if (address) {
        const updatedDetails = {
          ...values,
          billing_address_id: address?.address_id || '',
          billingName: address?.firstname
            ? address?.firstname + ' ' + address?.lastname
            : '',
          billingTelephone: address?.telephone || '',
          billingPincode: address?.postcode || '',
          billingSociety: address?.address_1 || '',
          billingArea: address?.address_2 || '',
          billingLandmark: address?.address_3 || '',
          billingCity: address?.pincodeDetails?.city || '',
          billingState: address?.pincodeDetails?.state || '',
          sameBillingAddress: sameAddress ? true : false,
        };

        dispatch(setGuestDetails(updatedDetails));
        localStorage.setItem('guestDetails', JSON.stringify(updatedDetails));
      }
    }
  }, [sameAddress, guestDetails]);

  const handleAddressUpdate = () => {
    dispatch(
      setGuestDetails({
        ...values,
        isAlternateTelephone: !values.alternateTelephone
          ? 'false'
          : values.isAlternateTelephone,
      })
    );
    setGuestDetailPincode(values);
    localStorage.setItem('guestDetails', JSON.stringify(values));
  };

  useEffect(() => {
    if (isUserAuthorized) {
      if (
        guestDetails?.billing_address_id === guestDetails?.delivery_address_id
      ) {
        setSameAddress(true);
      } else if (guestDetails?.billing_address_id) {
        setSameAddress(false);
      }
    } else {
      if (guestDetails?.billingName) {
        setSameAddress(false);
      } else {
        setSameAddress(true);
      }
    }
  }, [
    isUserAuthorized,
    guestDetails?.billing_address_id,
    guestDetails?.delivery_address_id,
    guestDetails?.billingName,
  ]);

  const handleChangeSameBillingAddress = (e: any) => {
    const checked = e.target.checked;
    setSameAddress(checked);
    handleChange('sameBillingAddress')(e);

    if (!checked) {
      [
        'billingName',
        'billingTelephone',
        'billingPincode',
        'billingSociety',
        'billingArea',
        'billingLandmark',
        'billingCity',
        'billingState',
      ].forEach((v) => handleChange(v)(''));
    }
    setBilingModalOpen(true);
  };

  const handleCheckoutAddressUpdate = (address: any) => {
    const isSameAddress =
      address?.address_id === guestDetails?.delivery_address_id;
    setSameAddress(isSameAddress);

    const fullName =
      `${address?.firstname || ''} ${address?.lastname || ''}`.trim();
    const finalPincode = address?.postcode || address?.pincode || '';
    const finalSociety = address?.address_1 || address?.society || '';
    const finalArea = address?.address_2 || address?.area || '';
    const finalLandmark = address?.address_3 || address?.landmark || '';
    const finalCity = address?.pincodeDetails?.city || address?.city || '';
    const finalState = address?.pincodeDetails?.state || address?.state || '';

    const updatedDetails = {
      ...values,
      billing_address_id: address?.address_id || '',
      billingName: address?.firstname ? fullName : '',
      billingTelephone: address?.telephone || '',
      billingPincode: finalPincode,
      billingSociety: finalSociety,
      billingArea: finalArea,
      billingLandmark: finalLandmark,
      billingCity: finalCity,
      billingState: finalState,
      sameBillingAddress:
        address?.address_id === guestDetails?.delivery_address_id,

      ...(address?.address_id === guestDetails?.delivery_address_id && {
        delivery_address_id: address?.address_id,
        deliveryName: fullName,
        telephone: address?.telephone || '',
        pincode: finalPincode,
        society: finalSociety,
        area: finalArea,
        landmark: finalLandmark,
        city: finalCity,
        state: finalState,
      }),
    };

    dispatch(setGuestDetails(updatedDetails));
    localStorage.setItem('guestDetails', JSON.stringify(updatedDetails));
    setSelectedAddressId(address?.address_id);
    setBilingModalOpen(false);
  };

  const handleAddressModalOpen = (address: any) => {
    setAddressFormModal({
      open: true,
      initialValues: address,
    });
  };

  return (
    <>
      {sameAddress ? (
        <div
          className={styles['ship-address']}
          style={{ padding: isMobile ? '15px' : '10px 15px' }}
        >
          <div className={styles['checkbox-group']}>
            <div className="check-field check-field-left">
              <label htmlFor="checkbox">
                Billing Address is the same as shipping address
              </label>
              <Field
                type="checkbox"
                name="sameBillingAddress"
                className="combo_checkbox"
                id="flexCheckDefault"
                checked={sameAddress}
                onChange={handleChangeSameBillingAddress}
              />
              {errors.sameBillingAddress && touched.sameBillingAddress && (
                <p className={`${styles['error-block']} ${styles['small']}`}>
                  {errors.sameBillingAddress}
                </p>
              )}
              <span className="checkbox"></span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className={`${styles['address-top']} px-4 pb-2 md:pt-2 md:pb-0 shadow-md md:shadow-none`}>
            <div className="flex items-center justify-normal md:justify-between gap-8 py-2 font-robotoregular">
              <p className="!text-sm !tracking-wide">BILLING ADDRESS</p>
              <button
                className="text-primaryBg font-robotomedium text-sm"
                onClick={() => setBilingModalOpen(true)}
              >
                {isUserAuthorized ? 'CHANGE' : 'EDIT'}
              </button>
            </div>


            <ModalWrapper
              open={bilingModalOpen}
              onOpenChange={(open) => {
                setBilingModalOpen(open);
                if (!open) {
                  const blankdetails = !guestDetails?.billingPincode;
                  const isSame =
                    guestDetails?.delivery_address_id ===
                    guestDetails?.billing_address_id;

                  if (!isUserAuthorized) {
                    setSameAddress(blankdetails);
                  }
                  if (isUserAuthorized) {
                    setSameAddress(isSame);
                  }
                }
              }}
              title={
                isUserAuthorized
                  ? isMobile
                    ? 'Select Address'
                    : 'Select Your Billing Address'
                  : 'Edit Address'
              }
            >
              {addressList?.length > 0 ? (
                <AddressModal
                  addressList={addressList}
                  selectedAddress={selectedAddressId}
                  handleAddressRadioChange={handleCheckoutAddressUpdate}
                  handleAddressModalOpen={handleAddressModalOpen}
                />
              ) : (
                <BillingForm
                  errors={errors}
                  touched={touched}
                  handleChange={handleChange}
                  handleUpdate={() => {
                    handleAddressUpdate();
                    setBilingModalOpen(false);
                  }}
                  getCityAndState={getCityAndState}
                />
              )}
            </ModalWrapper>
            {guestDetails?.billingName && (
              <>
                <span className="text-sm md:text-base tracking-wide font-robotomedium text-secondarytext capitalize">
                  {guestDetails?.billingName}
                </span>
                <p className="pt-1 md:pt-2">
                  {formatAddress([
                    guestDetails?.billingSociety,
                    guestDetails?.billingArea,
                    guestDetails?.billingLandmark,
                  ])}
                </p>
                <p>
                  {formatAddress([
                    guestDetails?.billingCity,
                    guestDetails?.billingState,
                    `Pin ${guestDetails?.billingPincode}`,
                  ])}
                </p>
                <p className="pt-1">
                  <strong>Mobile:</strong> {guestDetails?.billingTelephone}
                </p>
              </>
            )}
          </div>
          <p className="hidden md:block mt-4" />
        </>
      )}

      <ModalWrapper
        open={addressFormModal.open}
        onOpenChange={(open) => {
          setAddressFormModal({ open, initialValues: {} });
        }}
        title={
          Object.keys(addressFormModal.initialValues).length > 0
            ? 'Edit Address'
            : 'Add New Address'
        }
      >
        <AddressForm
          handleSubmit={(values) => {
            handleAddressSubmit(values);
            if (values.address_id === selectedAddressId) {
              handleCheckoutAddressUpdate(values);
            }
          }}
          initValues={addressFormModal.initialValues}
        />
      </ModalWrapper>
    </>
  );
}
