import { shipSvg } from '@/components/CommonSvg';
import LeadFormDelivery from '@/components/product-detail/main/delivery-form/LeadFormDelivery';
import StoreSideBar from '@/components/product-detail/main/delivery-form/StoreSideBar';
import styles from '@/components/product-detail/main/delivery-form/style.module.scss';
import { AppDispatch } from '@/store';
import {
  getStoresPincode,
  setStorePincode,
} from '@/store/features/storeLocationSlice';
import { decodeHTMLEntities } from '@/utils/common';
import { getCookie, setCookie } from 'cookies-next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AssemblyCharge from '../AssemblyCharge';
import EarlyDeliveryModal from '@/components/common/ModalUI/EarlyDeliveryModal';

interface DeliveryFormProps {
  product: {
    product_id: string;
    quantity?: number;
    special_price?: number;
    speed_shipping_days?: number;
    furniture_type?: string;
    material_type?: string;
    material_code?: string;
    brand?: string;
    category_id: string;
    inventory_check_plant: string;
    sap_top_inv: number;
    flat_off?: number;
    installation_type: string;
    merchant_detail_id: number;
    date_added: string;
  };
}

const DeliveryForm: React.FC<DeliveryFormProps> = ({ product }) => {
  const savedReduxPincode = useSelector(getStoresPincode);
  const [pincode, setPincode] = useState<string>('');
  const [isTextEnable, setIsTextEnable] = useState(true);
  const [placeHolder, setPlaceHolder] = useState<string>('');
  const [deliveryForm, setDeliveryForm] = useState(false);
  const [pincodeApiRes, setPincodeApiRes] = useState<any>(null);
  const [pinErrorMessage, setPinErrorMessage] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const savedPincode = savedReduxPincode || (getCookie('pincode') as string);
    const savedCity = getCookie('city') as string;
    if (savedPincode) {
      setPincode(savedPincode);
      setPlaceHolder(`${savedPincode} : ${savedCity?.toLocaleUpperCase()}`);
      setIsTextEnable(false); // Disable text input if pincode exists
    }
  }, [savedReduxPincode]);

  useEffect(() => {
    if (pincode && pincode.length === 6) {
      getTimeLine();
    }
  }, [pincode, product?.product_id]);

  const getTimeLine = async () => {
    setDeliveryForm(false);
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/getPin`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            pincode,
            quantity: product.quantity?.toString() || '',
            product_id: product.product_id,
            p_price: product.special_price?.toString() || '',
            productshiping: product.speed_shipping_days?.toString() || '',
            installReq: `${product.furniture_type}_${product.material_type}`,
            material_type: product.material_type || '',
            material: product.material_code || '',
            brand: product.brand || '',
            inventory_check_plant: product.inventory_check_plant || '',
            sap_top_inv: product?.sap_top_inv?.toString() || '0',
            date_added: product?.date_added,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();
      const result = data?.data?.data;

      if (!result || Object.keys(result).length === 0) {
        setPincodeApiRes(null);
        setPlaceHolder(pincode);
        setDeliveryForm(true);
        setIsTextEnable(false);
        return;
      }

      setPincodeApiRes(result);
      const row = result?.pincodeData?.dataValues;
      if (row?.city) {
        setCookie('city', row?.city);
        setCookie('state', row?.state);
        setCookie('pincode', pincode);
        dispatch(setStorePincode(pincode));

        setPlaceHolder(`${pincode} : ${row?.city?.toLocaleUpperCase()}`);
        setIsTextEnable(false); // lock the input
      }
    } catch (error: any) {
      console.error('getTimeLine ~ error:', error);
      setPinErrorMessage(error.message || 'Error fetching delivery details.');
    } finally {
      setLoading(false);
    }
  };

  const handlePinSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPinErrorMessage('');
    setPincode(numericValue);
  };

  const handleChangeClick = () => {
    setPincode('');
    setIsTextEnable(true);
    setPlaceHolder('');
    setPincodeApiRes(null);
    setDeliveryForm(false);
  };

  return (
    <div className={`${styles.deliverForm} bg-white`}>
      <p
        className={`${styles.titleFinish} !font-pangrammedium px-3 md:px-0 !text-font15 text-darkColor tracking-wide`}
      >
        Check Delivery Date
      </p>
      <div className={styles.changebox}>
        <div className={`${styles.formPin} px-3 md:px-0 md:w-3/4 w-full`}>
          <input
            type="text"
            placeholder={'Enter Pincode'}
            className={`${styles.field__input} w-full`}
            maxLength={6}
            value={isTextEnable ? pincode : placeHolder}
            onChange={handlePinSearch}
            disabled={!isTextEnable}
          />
          <button
            type="button"
            className={`${styles.btnDelivry} ${styles.apply}`}
            onClick={!isTextEnable ? handleChangeClick : undefined}
            disabled={loading}
          >
            {loading ? 'Loading...' : isTextEnable ? 'Apply' : 'Change'}
          </button>
          {/* <input
            type="submit"
            value={isTextEnable ? 'Apply' : 'Change'}
            className={`${styles.btnDelivry} ${styles.apply} `}
            onClick={handleApplyClick}
          /> */}
        </div>

        {pinErrorMessage && (
          <p className={`${styles.pinError} px-3 md:px-0 mb-2`}>
            {pinErrorMessage}
          </p>
        )}

        {!pincodeApiRes?.delivery_charges && !deliveryForm && (
          <p className={`${styles.delNote} px-3 md:px-0 mb-1`}>
            Enter your pincode to check delivery availability, assembly
            information & additional details
          </p>
        )}

        {deliveryForm && (
          <LeadFormDelivery
            productId={product.product_id}
            categoryId={product.category_id}
            pincode={pincode}
          />
        )}

        {pincodeApiRes?.delivery_charges && (
          <div className="flex items-center justify-start gap-2 text-sm mb-2 px-3 md:px-0">
            {shipSvg}
            <div
              className="text-green-600"
              dangerouslySetInnerHTML={{
                __html: decodeHTMLEntities(pincodeApiRes.delivery_charges),
              }}
            />
          </div>
        )}
        {pincodeApiRes?.delivery_charges && product?.installation_type == "Expert-Assembly"
          && <AssemblyCharge merchantId={product?.merchant_detail_id} price={Number(product?.special_price) - (Number(product?.flat_off) || 0)} />
        }
        {pincodeApiRes?.earlyDelivery ? <EarlyDeliveryModal productId={product?.product_id} /> : null}

        <StoreSideBar
          storeData={pincodeApiRes?.pincodeData?.stores}
          handlePinSearch={handlePinSearch}
          pincode={pincode}
          pinErrorMessage={pinErrorMessage}
          inventory={pincodeApiRes?.inventoryRecords}
        />
      </div>
    </div>
  );
};

export default DeliveryForm;
