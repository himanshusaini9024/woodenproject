import React from 'react';
import styles from './style.module.scss';
import { formatAddress } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SelectAddressProps {
  isCheck: boolean;
  pincode: string;
  city: string;
  setPincode: (v: string) => void;
  setIsCheck: (v: boolean) => void;
  checkIsDeliveryAvailable: (
    v: string,
    success?: () => void,
    error?: () => void
  ) => void;
  addresses: string[];
  setAddressDetail: (v: any) => void;
  handleAddressModalClose: any;
  orderPlacementAvailable: boolean;
  setOrderPlacementAvailable: (v: boolean) => void;
}
const SelectAddressModal: React.FC<SelectAddressProps> = ({
  isCheck,
  pincode,
  city,
  setPincode,
  setIsCheck,
  checkIsDeliveryAvailable,
  addresses = [],
  setAddressDetail,
  handleAddressModalClose,
  orderPlacementAvailable,
  setOrderPlacementAvailable,
}) => {
  const handleAddressRadio = (details: any) => {
    setPincode(details.postcode);
    setIsCheck(true);
    checkIsDeliveryAvailable(details.postcode, handleAddressModalClose);
    setAddressDetail(details);
  };
  return (
    <div className={`${styles['saved-address']}`}>
      <div className={`${styles['search-pin']}`}>
        <div className={`${styles['input-group']}`}>
          <label className={`${styles['field-label']}`}>
            Enter your pincode for delivery datails
          </label>

          {isCheck ? (
            <input
              type="text"
              placeholder={`${pincode} ${city ? ` : ${city} ` : ''}`}
              id="pincode"
              value={`${pincode} ${city ? ` : ${city} ` : ''}`}
              onChange={(e) => setPincode(e.target.value)}
              className={styles['pincode']}
              maxLength={6}
              pattern="[0-9]{6}"
              disabled
            />
          ) : (
            <input
              type="text"
              placeholder="Enter Pincode Here"
              id="pincode"
              value={pincode}
              onChange={(e) => {
                const text = e.target.value;
                const numericValue = text.replace(/[^0-9]/g, '');
                setPincode(numericValue);
              }}
              className={styles['pincode']}
              maxLength={6}
              pattern="[0-9]{6}"
            />
          )}
          {!isCheck ? (
            <button
              type="button"
              id="check-btn"
              className={styles['check-btn']}
              disabled={!pincode}
              onClick={() => {
                setIsCheck(true),
                  checkIsDeliveryAvailable(pincode, handleAddressModalClose);
                setAddressDetail({});
              }}
            >
              check
            </button>
          ) : (
            <button
              type="button"
              id="check-btn"
              className={styles['check-btn']}
              onClick={() => {
                setIsCheck(false),
                  setPincode(''),
                  setOrderPlacementAvailable(true);
              }}
            >
              change
            </button>
          )}
        </div>
        {!orderPlacementAvailable && isCheck && (
          <p className={`${styles['error-block']}`}>Delivery not available</p>
        )}
        <p className={styles['location-text']}>
          {' '}
          <WsStaticImage
            src={'/images/cart/location.svg'}
            alt="location"
            className={`${styles['search-pin-img']}`}
            height={18}
            width={18}
          />
          Use my current location
        </p>
      </div>
      {addresses?.length > 0 && (
        <>
          <div className={`${styles['address--card']}`}>
            <p className={`${styles['head']}`}>Saved address</p>
            {addresses.map((add: any, i: number) => (
              <div className={`${styles['address-option']}`} key={i}>
                <label className="filter-label-radio radio-md">
                  <input
                    type="radio"
                    name="delivery_address"
                    value={add.address_id}
                    checked={add.postcode == pincode}
                    onChange={() => handleAddressRadio(add)}
                  />
                  <span className="checkmarkbtn"></span>
                </label>
                <article>
                  <span id="name149302">
                    {add.firstname + ' ' + add.lastname}
                  </span>
                  <p id="149302">
                    {formatAddress([
                      add?.address_1,
                      add?.address_2,
                      add?.address_3,
                      add?.pincodeDetails?.city,
                      add?.pincodeDetails?.state,
                      `Pin ${add?.postcode}`,
                    ])}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SelectAddressModal;
