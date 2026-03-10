import { gstNumberRegex } from '@/utils/commonValidations';
import axios from 'axios';
import { Field, Form, Formik, FormikProps, useFormikContext } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useRef } from 'react';
import * as yup from 'yup';
import styles from './style.module.scss';
const WsButton = dynamic(import('@/components/common/WsButton'), {
  ssr: false,
});
interface BuyingForBusinessProps {
  handleSubmit: any;
  values: any;
  open: boolean;
}
const BuyingForBusinessMobile: React.FC<BuyingForBusinessProps> = ({
  handleSubmit,
  values,
  open,
}) => {
  const ref: any = useRef(null);
  const validationSchema = yup.object({
    GSTNumber: yup
      .string()
      .trim()
      .required('This field is required')
      .matches(gstNumberRegex, 'Please Provide Valid GST Number'),
    companyAddress: yup.string().trim().required().label('Company Address'),
    companyName: yup.string().required().label('Company Name'),
  });

  interface FormValues {
    companyName: string; //when isBuyingForBusiness
    companyAddress: string;
    GSTNumber: string;
    gst_sez: string;
  }

  useEffect(() => {
    if (open) {
      ref?.current?.resetForm();
    }
  }, [open]);

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const { setFieldValue } = useFormikContext();

  const handleChange = async (e: any) => {
    const GSTNumber = e.target.value;
    setFieldValue('GSTNumber', GSTNumber);
    if (GSTNumber && GSTNumber.length === 15) {
      try {
        const response: any = await axios.post(
          `${baseUrl}/gst-details`,
          { gst_code: GSTNumber } // Pass gst_code in the body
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

  return (
    <div className={`${styles['price-detail']} ${styles['card-gst']}`}>
      <div className={`${styles['gstin-box']} ${styles['form-d-block']}`}>
        <Formik
          innerRef={ref}
          initialValues={{
            companyName: values.companyName || '',
            companyAddress: values.companyAddress || '',
            GSTNumber: values.GSTNumber || '',
            gst_sez: values.gst_sez || null,
          }}
          onSubmit={(formData) => {
            handleSubmit(formData);
          }}
          validationSchema={validationSchema}
          validateOnChange
          enableReinitialize
        >
          {({ errors, touched, isValid }: FormikProps<FormValues>) => (
            <>
              <Form>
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
                        onChange={handleChange}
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
                        component="textarea"
                        rows="4"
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
                  <Field type="hidden" name="gst_sez" />
                  <div className="wdCol-lg-12 wdCol-md-12">
                    {/* <div className={styles['cart-login-btn']}> */}
                    <WsButton
                      className={`${styles['cart_btn-md']} ${styles['btn']} ${styles['btn-warning']}`}
                      onClick={handleSubmit}
                      type="submit"
                      disabled={!isValid}
                    >
                      CONFIRM AND SAVE
                    </WsButton>
                    {/* </div> */}
                  </div>
                </div>
              </Form>
            </>
          )}
        </Formik>
        {/* <p className={styles['notes']}>
          {' '}
          <strong> Note : </strong> After placing an order, GSTIN cannot be
          changed. Registration state must match either with the billing or the
          shipping state.
        </p> */}
      </div>
    </div>
  );
};

export default BuyingForBusinessMobile;
