import WsImage from '@/components/common/WsImage';
import { AppDispatch } from '@/store';
import { getCustomerAddressData } from '@/store/features/customerAddressSlice';
import { decodeHTMLEntities } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Billing from './billing';
import BuyingForBusiness from './buying-for-business/buying-for-business';
import ServiceLiftOptions from './service-lift';
import Shipping from './shipping';
import styles from './style.module.scss';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface LeftSideContentProps {
  guestDetails: any;
  handleChange: any;
  errors: any;
  touched: any;
  values: any;
  getCityAndState: any;
  getPriceDetails: any;
  isMobile: boolean;
  setFieldValue: any;
  isUserAuthorized: any;
  customer_id: any;
  setGuestDetailPincode: any;
  priceDetails: any;
}

const LeftSideContent: React.FC<LeftSideContentProps> = ({
  guestDetails,
  handleChange,
  errors,
  touched,
  values,
  getCityAndState,
  getPriceDetails,
  isUserAuthorized,
  customer_id,
  priceDetails,
  setGuestDetailPincode,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [sameAddress, setSameAddress] = useState(true);
  const [accordian, setAccordian] = useState(true);
  const [addressList, setAddress] = useState<any[]>([]);
  useEffect(() => {
    const details: any = localStorage.getItem('customerDetails');
    const { customer_id } = JSON.parse(details) || {};
    dispatch(getCustomerAddressData({ customer_id })).then((response) => {
      if (response?.payload?.code == 200) {
        const res = response?.payload?.data?.[0];
        if (res?.myAddress) setAddress(res.myAddress);
      }
    });
  }, []);
  const productDetails = priceDetails?.products;

  return (
    <>
      <div className={`${isMobile ? 'px-0' : ''} wdCol-lg-8 wdCol-md-8`}>
        <div className="attention">
          <div className="mb-3 bg-white shadow">
            <div className="hidden md:block pt-4 md:p-4 border-b border-gray-300 font-robotoregular">
              <p className="font-robotoregular tracking-wide text-base text-secondarytext">
                Confirm Order
              </p>
            </div>
            <div className="border-0 flex justify-between">
              <div className={`${styles['confirm-order']}`}>
                {isMobile ? (
                  <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1" className="border-none">
                      <AccordionTrigger
                        onClick={() => {
                          setAccordian(!accordian);
                        }}
                        className="px-4 py-3"
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="w-full"
                        >
                          <Shipping
                            setAddress={setAddress}
                            setSameAddress={setSameAddress}
                            customer_id={customer_id}
                            guestDetails={guestDetails}
                            isUserAuthorized={isUserAuthorized}
                            addressList={addressList}
                            values={values}
                            errors={errors}
                            touched={touched}
                            accordian={accordian}
                            handleChange={handleChange}
                            getCityAndState={getCityAndState}
                            sameAddress={sameAddress}
                            setGuestDetailPincode={setGuestDetailPincode}
                          />
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-0 md:w-[80%]">
                        <p className="my-1" />

                        <Billing
                          setAddress={setAddress}
                          setSameAddress={setSameAddress}
                          customer_id={customer_id}
                          guestDetails={guestDetails}
                          isUserAuthorized={isUserAuthorized}
                          addressList={addressList}
                          values={values}
                          errors={errors}
                          touched={touched}
                          handleChange={handleChange}
                          getCityAndState={getCityAndState}
                          sameAddress={sameAddress}
                          setGuestDetailPincode={setGuestDetailPincode}
                        />

                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ) : (
                  <>
                    <Shipping
                      setAddress={setAddress}
                      setSameAddress={setSameAddress}
                      customer_id={customer_id}
                      guestDetails={guestDetails}
                      isUserAuthorized={isUserAuthorized}
                      addressList={addressList}
                      values={values}
                      errors={errors}
                      touched={touched}
                      handleChange={handleChange}
                      getCityAndState={getCityAndState}
                      sameAddress={sameAddress}
                      setGuestDetailPincode={setGuestDetailPincode}
                    />

                    <p className="mt-4 w-[96%] mx-auto" />

                    <Billing
                      setAddress={setAddress}
                      setSameAddress={setSameAddress}
                      customer_id={customer_id}
                      guestDetails={guestDetails}
                      isUserAuthorized={isUserAuthorized}
                      addressList={addressList}
                      values={values}
                      errors={errors}
                      touched={touched}
                      handleChange={handleChange}
                      getCityAndState={getCityAndState}
                      sameAddress={sameAddress}
                      setGuestDetailPincode={setGuestDetailPincode}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
          <ServiceLiftOptions
            values={values}
            handleChange={handleChange}
            getPriceDetails={getPriceDetails}
          />
          {/* BUYING FOR BUSINESS CHECK */}

          <BuyingForBusiness guestDetails={guestDetails} values={values} />

          <div
            className={`mt-5 ${styles['price-detail']} ${styles['order-summary-card']}`}
            id="ordersummary"
          >
            <span className={styles['lead']}>
              Order Summary
              <span className={styles['totol-items']}>
                ({priceDetails?.count} items)
              </span>
            </span>
            <ul className={styles['order-list']}>
              {productDetails?.map((item: any, index: number) => (
                <li key={index}>
                  <WsImage src={item?.image} width={100} height={100} alt="" />
                  <div className={styles['detail']}>
                    <span>{decodeHTMLEntities(item.name)}</span>
                    <p className={styles['Quantity']}>
                      Quantity : {item.quantity}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeftSideContent;
