// components/BuyingForBusinessFormResponsive.tsx

import { AppDispatch } from '@/store';
import { setGuestDetails } from '@/store/features/guestSlice';
import { gstNumberRegex } from '@/utils/commonValidations';
import { useMediaQuery } from '@react-hook/media-query';
import axios from 'axios';
import { Field, Form, Formik, FormikErrors } from 'formik';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

interface FormValues {
  companyName: string;
  companyAddress: string;
  GSTNumber: string;
  gst_sez: string | null;
}

interface Props {
  onSubmit: (data: FormValues) => void;
  guestDetails: any;
  resetBusinessDetails: () => void;
  values: any;
  setChecked: (checked: boolean) => void;
}

const validationSchema = yup.object({
  GSTNumber: yup
    .string()
    .trim()
    .required('GST number is required')
    .matches(gstNumberRegex, 'Please provide a valid GST number'),
  companyName: yup.string().trim().required('Company name is required'),
  companyAddress: yup.string().trim().required('Company address is required'),
});

const BuyingForBusinessForm: React.FC<Props> = ({
  onSubmit,
  guestDetails,
  resetBusinessDetails,
  values,
  setChecked,
}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const dispatch = useDispatch<AppDispatch>();
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  const [isLoading, setIsLoading] = useState(false);

  const defaults: FormValues = {
    companyName: guestDetails?.companyName || '',
    companyAddress: guestDetails?.companyAddress || '',
    GSTNumber: guestDetails?.GSTNumber || '',
    gst_sez: guestDetails.gst_sez || null,
  };

  const fetchGSTDetails = async ({
    GSTNumber,
    setFieldValue,
    validateForm,
  }: {
    GSTNumber: string;
    setFieldValue: (
      field: string,
      value: any,
      shouldValidate?: boolean
    ) => void;
    validateForm: () => Promise<FormikErrors<FormValues>>;
  }) => {
    if (GSTNumber) {
      try {
        setIsLoading(true);
        const response: any = await axios.post(`${baseUrl}/gst-details`, {
          gst_code: GSTNumber,
        });

        setFieldValue(
          'companyName',
          response?.data?.result?.tradeNam || '',
          false
        );

        let fullAddress = '';
        const pradrAddress = response?.data?.result?.pradr?.addr;

        if (pradrAddress) {
          fullAddress = [
            pradrAddress.flno,
            pradrAddress.bno,
            pradrAddress.bnm,
            pradrAddress.st,
            pradrAddress.loc,
            pradrAddress.dst,
            pradrAddress.stcd,
            pradrAddress.pncd,
          ]
            .filter((v) => !!v)
            .join(', ');

          setFieldValue('companyAddress', fullAddress, false);
          const stz = response?.data?.result?.dty;
          if (stz === 'SEZ Unit') {
            setFieldValue('gst_sez', stz);
          }
        } else {
          setFieldValue('companyAddress', '', false);
        }

        // Update redux/localStorage only on desktop
        if (!isMobile) {
          const updated = {
            ...values,
            GSTNumber,
            companyName: response?.data?.result?.tradeNam || '',
            companyAddress: fullAddress || '',
            isBuyingForBusiness: true,
            gst_sez: response?.data?.result?.dty || null,
          };
          dispatch(setGuestDetails(updated));
          localStorage.setItem('guestDetails', JSON.stringify(updated));
          setChecked(true);
        }

        await validateForm();
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching GST details:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Formik
      initialValues={defaults}
      enableReinitialize
      validateOnMount={true}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        errors,
        touched,
        setFieldValue,
        validateForm,
        isValid,
        resetForm,
        dirty,
      }) => {
        return (
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* GST Number */}
            <div className="relative">
              <Field
                name="GSTNumber"
                maxLength={15}
                placeholder="GST Number"
                className="w-full border rounded p-3"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setFieldValue('GSTNumber', e.target.value);
                  if (e.target.value && e.target.value.length === 15) {
                    fetchGSTDetails({
                      GSTNumber: e.target.value,
                      setFieldValue,
                      validateForm,
                    });
                  }
                }}
              />
              {isLoading && (
                <svg
                  className="animate-spin h-5 w-5 absolute top-3 right-4"
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.9375 0.0107422C13.4286 0.238436 17 3.95231 17 8.5C17 13.1944 13.1944 17 8.5 17C3.95231 17 0.238436 13.4286 0.0107422 8.9375L0 8.5H1.5459C1.5459 12.3409 4.65911 15.4541 8.5 15.4541C12.3409 15.4541 15.4541 12.3409 15.4541 8.5C15.4541 4.77899 12.5322 1.74073 8.85742 1.55469L8.5 1.5459V0L8.9375 0.0107422Z"
                    fill="#E27A34"
                  />
                  <mask
                    id="mask0_14942_26863"
                    style={{ maskType: 'luminance' }}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="17"
                    height="17"
                  >
                    <path
                      d="M8.9375 0.0107422C13.4286 0.238436 17 3.95231 17 8.5C17 13.1944 13.1944 17 8.5 17C3.95231 17 0.238436 13.4286 0.0107422 8.9375L0 8.5H1.5459C1.5459 12.3409 4.65911 15.4541 8.5 15.4541C12.3409 15.4541 15.4541 12.3409 15.4541 8.5C15.4541 4.77899 12.5322 1.74073 8.85742 1.55469L8.5 1.5459V0L8.9375 0.0107422Z"
                      fill="white"
                    />
                  </mask>
                  <g mask="url(#mask0_14942_26863)"></g>
                </svg>
              )}
              {isMobile && !isLoading && dirty && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    resetForm();
                    resetBusinessDetails();
                  }}
                  className="absolute top-3 right-4 text-secondary700"
                >
                  Clear
                </button>
              )}
              {errors.GSTNumber && touched.GSTNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.GSTNumber}</p>
              )}
            </div>

            {/* Company Name */}
            <div>
              <Field
                name="companyName"
                maxLength={100}
                placeholder="Company Name"
                className="w-full border rounded p-3"
              />
              {errors.companyName && touched.companyName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.companyName}
                </p>
              )}
            </div>

            {/* Company Address */}
            <div className="md:col-span-2">
              <Field
                as="textarea"
                rows={3}
                name="companyAddress"
                maxLength={128}
                placeholder="Road Name, Area, Street"
                className="w-full border rounded p-3 md:max-h-28"
              />
              {errors.companyAddress && touched.companyAddress && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.companyAddress}
                </p>
              )}
            </div>

            <Field type="hidden" name="gst_sez" />


            <article className='md:col-span-2'>
              <p className="py-2 text-sm tracking-wide text-secondary700">
                <strong className="text-secondarytext clear-left">
                  Note :{' '}
                </strong>
                After placing an order, GSTIN cannot be changed. Registration
                state must match either with the billing or the shipping
                state.
              </p>
            </article>

            {/* Submit button */}
            <div className="mt-12 md:mt-0 md:hidden md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={!isValid}
                className="bg-primaryBg w-full text-white text-base font-pangrammedium px-6 py-3 rounded disabled:opacity-60 uppercase"
              >
                Save and continue
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default BuyingForBusinessForm;
