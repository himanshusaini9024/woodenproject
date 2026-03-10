import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useMediaQuery } from '@react-hook/media-query';
import { Field, useFormikContext } from 'formik';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
// import { apiService } from '@/services/ApiService';
// import BuyingForBusinessMobile from '@/components/payment/payment-body/buying-for-business/bfb-mobile';
import axios from 'axios';

interface BuyingForBusinessProps {
  errors: any;
  touched: any;
  guestDetails: any;
  values: any;
  handleChange: any;
  setBusinessModal: any;
}
const BuyingForBusiness: React.FC<BuyingForBusinessProps> = ({
  errors,
  touched,
  guestDetails,
  values,
  handleChange,
}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [modalOpen, setModalOpen] = useState(false);
  const [businessModalSubmit, setBusinessModalSubmit] = useState(
    guestDetails?.isBuyingForBusiness ? true : false
  );
  // console.log(businessModalSubmit, 'businessModalSubmit');
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const { setFieldValue } = useFormikContext();

  // const handleBusinessSubmit = (formData: any) => {
  //   Object.keys(formData).map((key) => {
  //     handleChange(key)(formData?.[key]);
  //   });
  //   setModalOpen(false);
  //   setBusinessModalSubmit(true);
  // };

  useEffect(() => {
    const fetchGSTDetails = async () => {
      if (values.GSTNumber && values.GSTNumber.length === 15) {
        try {
          const response: any = await axios.post(
            `${baseUrl}/gst-details`,
            { gst_code: values.GSTNumber } // Pass gst_code in the body
          );

          setFieldValue('companyName', response?.data?.result?.tradeNam || '');
          const pradrAddress = response?.data?.result?.pradr?.addr;

          if (pradrAddress) {
            // Construct the address from pradr
            const fullAddress = [
              pradrAddress.flno,
              pradrAddress.bno,
              pradrAddress.bnm,
              pradrAddress.st,
              pradrAddress.loc,
              pradrAddress.dst,
              pradrAddress.stcd,
              pradrAddress.pncd,
            ]
              .filter(
                (value) => value !== undefined && value !== null && value !== ''
              )
              .join(', ');

            setFieldValue('companyAddress', fullAddress);
            const stz = response?.data?.result?.dty;
            if (stz === 'SEZ Unit') {
              setFieldValue('gst_sez', stz);
            }
          } else {
            setFieldValue('companyAddress', '');
          }
        } catch (error) {
          console.error('Error fetching GST details:', error);
        }
      }
    };

    fetchGSTDetails();
  }, [values.GSTNumber, setFieldValue]);

  return (
    <div className={`${styles['price-detail']} ${styles['card-gst']}`}>
      <div className={styles['title-top']}>
        <div className="check-field check-field-left">
          {isMobile ? (
            <Sheet open={modalOpen} onOpenChange={(open) => setModalOpen(open)}>
              <SheetTrigger className="text-primaryBg">
                <Field
                  type="checkbox"
                  name="isBuyingForBusiness"
                  className="form-check-input"
                  id="flexCheckDefault"
                  checked={businessModalSubmit}
                  onChange={(e: any) => {
                    handleChange('isBuyingForBusiness')(e);
                    handleChange('GSTNumber')('');
                    handleChange('companyName')('');
                    handleChange('companyAddress')('');
                    if (e.target.checked && isMobile)
                      // handleModalOpen('buyingForBusinessModal');
                      setModalOpen(true);
                    if (!e.target.checked && isMobile)
                      setBusinessModalSubmit(false);
                  }}
                />
                <span className="checkbox"></span>
              </SheetTrigger>
              <SheetContent className="w-full py-2  p-0 flex flex-col gap-0">
                <SheetHeader className="p-4 md:mb-4 shadow">
                  <SheetTitle className="text-base font-normal tracking-wide !text-secondarytext font-pangramregular">
                    Biling Address
                  </SheetTitle>
                </SheetHeader>
                <SheetDescription className="px-4 pt-5">
                  {/* <BuyingForBusinessMobile
                    handleSubmit={handleBusinessSubmit}
                    initValues={values}
                    open={modalOpen}
                  /> */}
                </SheetDescription>
              </SheetContent>
            </Sheet>
          ) : (
            <>
              <Field
                type="checkbox"
                name="isBuyingForBusiness"
                className="form-check-input"
                id="flexCheckDefault"
                onChange={(e: any) => {
                  handleChange('isBuyingForBusiness')(e);
                  handleChange('GSTNumber')('');
                  handleChange('companyName')('');
                  handleChange('companyAddress')('');
                  if (e.target.checked && isMobile) {
                    setModalOpen(true);
                  }
                }}
              />
              <span className="checkbox"></span>
            </>
          )}
          <label
            onClick={() => {
              if (values.isBuyingForBusiness && isMobile) {
                // handleModalOpen('buyingForBusinessModal');
                setModalOpen(true);
              }
            }}
            className="!font-pangramregular !text-secondarytext"
          >
            Buying For Your Business Add GSTIN? {' '}
          </label>
        </div>
      </div>
      <div
        className={`${styles['gstin-box']} ${styles['d-none-sm']} ${values.isBuyingForBusiness ? styles['form-d-block'] : styles['form-d-none']}`}
      >
        <div className="wdRow wdgx-3">
          <div className="wdCol-lg-6 wdCol-md-6">
            <div className={styles['input-group']}>
              <Field
                type="text"
                placeholder="GST Number"
                name="GSTNumber"
                maxLength={100}
                className={`${styles['field__input']}`}
                id="GSTNumber"
              />
              {errors.GSTNumber && touched.GSTNumber && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.GSTNumber}
                </p>
              )}
            </div>
          </div>
          <div className="wdCol-lg-6 wdCol-md-6">
            <div className={styles['input-group']}>
              <Field
                type="text"
                placeholder="Company Name"
                name="companyName"
                maxLength={100}
                className={`${styles['field__input']}`}
                id="companyName"
              />
              {errors.companyName && touched.companyName && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.companyName}
                </p>
              )}
            </div>
          </div>
          <div className="wdCol-lg-12 wdCol-md-12">
            <div className={styles['input-group']}>
              <Field
                type="text"
                placeholder="Company Address"
                name="companyAddress"
                maxLength={128}
                className={`${styles['field__input']}`}
                id="companyAddress"
              />
              {errors.companyAddress && touched.companyAddress && (
                <p
                  id="reg_form_mobile"
                  className={`${styles['error-block']} ${styles['small']}`}
                >
                  {errors.companyAddress}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyingForBusiness;
