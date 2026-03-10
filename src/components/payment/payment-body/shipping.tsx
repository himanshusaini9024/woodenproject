import { setGuestDetails } from '@/store/features/guestSlice';
import { formatAddress } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import AddressForm from './address-form';
import AddressList from './address-list';
import { ModalWrapper } from './modal-wrapper';
import ShippingForm from './shipping-form';
import styles from './style.module.scss';
import { useAddressHandling } from './useAddress';

type ShippingProps = {
  customer_id: string;
  setAddress: (address: any) => void;
  sameAddress: boolean;
  setSameAddress: (same: boolean) => void;
  guestDetails: any;
  isUserAuthorized: boolean;
  addressList: any[];
  accordian?: boolean;
  values: any;
  errors: any;
  touched: any;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  getCityAndState: (pincode: string) => void;
  setGuestDetailPincode: (values: any) => void;
};

export default function Shipping({
  customer_id,
  setAddress,
  setSameAddress,
  guestDetails,
  isUserAuthorized,
  addressList,
  values,
  errors,
  touched,
  accordian,
  handleChange,
  getCityAndState,
  sameAddress,
  setGuestDetailPincode,
}: ShippingProps) {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [shipingModalOpen, setShipingModalOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(
    values?.delivery_address_id
  );

  const { addressFormModal, setAddressFormModal, handleAddressSubmit } =
    useAddressHandling(customer_id, setAddress);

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

  const handleCheckoutAddressUpdate = (address: any) => {
    const isSameAddress =
      address?.address_id === guestDetails?.billing_address_id;
    setSameAddress(isSameAddress);

    const fullName =
      `${address?.firstname || ''} ${address?.lastname || ''}`.trim();
    const finalPincode = address?.postcode || address?.pincode || '';
    const finalSociety = address?.address_1 || address?.society || '';
    const finalArea = address?.address_2 || address?.area || '';
    const finalLandmark = address?.address_3 || address?.landmark || '';
    const finalCity = address?.pincodeDetails?.city || address?.city || '';
    const finalState = address?.pincodeDetails?.state || address?.state || '';
    const isAlternateTelephone = address.isAlternateTelephone || false;
    const alternateTelephone = address.alternateTelephone || '';

    const updatedDetails = {
      ...values,
      delivery_address_id: address?.address_id,
      deliveryName: fullName,
      telephone: address?.telephone || '',
      alternateTelephone,
      isAlternateTelephone,
      pincode: finalPincode,
      society: finalSociety,
      area: finalArea,
      landmark: finalLandmark,
      city: finalCity,
      state: finalState,
      sameBillingAddress:
        address?.address_id === guestDetails?.billing_address_id,

      ...(sameAddress && {
        billing_address_id: address?.address_id,
        billingName: fullName,
        billingTelephone: address?.telephone || '',
        billingPincode: finalPincode,
        billingSociety: finalSociety,
        billingArea: finalArea,
        billingLandmark: finalLandmark,
        billingCity: finalCity,
        billingState: finalState,
      }),
    };

    dispatch(setGuestDetails(updatedDetails));
    localStorage.setItem('guestDetails', JSON.stringify(updatedDetails));
    setSelectedAddressId(address?.address_id);
    setShipingModalOpen(false);
  };

  const handleAddressModalOpen = (address: any) => {
    setAddressFormModal({
      open: true,
      initialValues: {
        ...address,
        ...{
          isAlternateTelephone: guestDetails?.isAlternateTelephone || 'false',
          alternateTelephone: guestDetails?.alternateTelephone || '',
        },
      },
    });
  };

  return (
    <div className={`${styles['address-top']} md:px-4 md:pt-4`}>
      <div className="flex items-center justify-normal md:justify-between gap-4 pb-2  font-robotoregular">
        <p className="!text-sm !tracking-wide font-medium">SHIPPING ADDRESS</p>
        <button
          className="text-primaryBg font-robotomedium text-sm"
          onClick={() => {
            setShipingModalOpen(true);
          }}
        >
          {isUserAuthorized ? 'CHANGE' : 'EDIT'}
        </button>
      </div>

      <ModalWrapper
        open={shipingModalOpen}
        onOpenChange={setShipingModalOpen}
        title={
          isUserAuthorized
            ? isMobile
              ? 'Select Address'
              : 'Select Your Shipping Address'
            : 'Edit Address'
        }
      >
        {addressList?.length > 0 ? (
          <AddressList
            addressList={addressList}
            selectedAddress={selectedAddressId}
            handleAddressRadioChange={handleCheckoutAddressUpdate}
            handleAddressModalOpen={handleAddressModalOpen}
          />
        ) : (
          <ShippingForm
            errors={errors}
            touched={touched}
            handleChange={handleChange}
            values={values}
            handleUpdate={() => {
              handleAddressUpdate();
              setShipingModalOpen(false);
            }}
            getCityAndState={getCityAndState}
          />
        )}
      </ModalWrapper>

      <ModalWrapper
        open={addressFormModal.open}
        onOpenChange={(open) =>
          setAddressFormModal({ open, initialValues: {} })
        }
        title={
          Object.keys(addressFormModal?.initialValues).length > 0
            ? 'Edit Address'
            : 'Add New Address'
        }
      >
        <AddressForm
          handleSubmit={(values) => {
            handleAddressUpdate();
            handleAddressSubmit(values);
            if (values.address_id === selectedAddressId) {
              handleCheckoutAddressUpdate(values);
            }
          }}
          initValues={addressFormModal.initialValues}
          isShipping={true}
        />
      </ModalWrapper>

      <p>
        {isMobile ? (
          <span
            className={`${accordian ? 'block' : ''} pb-1 pr-2 text-sm tracking-wide font-robotomedium text-secondarytext transition-all duration-300 ease-in-out capitalize`}
          >
            {guestDetails?.deliveryName}
          </span>
        ) : (
          <span className="block pb-2 text-sm md:text-base tracking-wide font-robotomedium text-secondarytext capitalize">
            {guestDetails?.deliveryName}
          </span>
        )}
        <span className="text-sm font-pangramregular">
          {formatAddress([
            guestDetails?.society,
            guestDetails?.area,
            guestDetails?.landmark,
          ])}
        </span>
      </p>

      {(!isMobile || accordian) && (
        <>
          <p
            className={`${isMobile ? 'transition-all duration-300 ease-in-out font-pangramregular tracking-wide' : ''}`}
          >
            {formatAddress([
              guestDetails?.city,
              guestDetails?.state,
              `Pin ${guestDetails?.pincode}`,
            ])}
          </p>

          <p
            className={`${isMobile ? 'pt-1 transition-all duration-300 font-robotoregular ease-in-out' : 'pt-1'}`}
          >
            <strong>Mobile:</strong> {guestDetails?.telephone}
          </p>

          {(guestDetails?.isAlternateTelephone === 'true' ||
            guestDetails?.isAlternateTelephone === true) && (
              <p
                className={`${isMobile ? 'transition-all duration-300 ease-in-out' : ''}`}
              >
                <strong>Alternate Mobile:</strong>{' '}
                {guestDetails?.alternateTelephone}
              </p>
            )}
        </>
      )}
    </div>
  );
}
