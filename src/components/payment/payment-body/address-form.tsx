import { Button } from '@/components/ui/button';
import { AppDispatch } from '@/store';
import { fetchStateAndCity } from '@/store/features/commonSlice';
import { phoneRegex } from '@/utils/commonValidations';
import { Field, Form, Formik, FormikProps } from 'formik';
import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';
import styles from './style.module.scss';
interface AddressFormProps {
  handleSubmit: (fromData: any) => void;
  open?: boolean;
  initValues: any;
  isShipping?: boolean;
}

const AddressForm: React.FC<AddressFormProps> = ({
  handleSubmit,
  open,
  initValues,
  isShipping = false,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const ref: any = useRef(null);

  const getValidationSchema = () => {
    return yup.object({
      telephone: yup
        .string()
        .trim()
        .required('Phone number is required')
        .matches(phoneRegex, 'Phone number is not valid')
        .test(
          'len',
          'Phone Number Must be exactly 10 characters',
          (val: any) => {
            return val?.length === 10;
          }
        )
        .nullable(),
      firstName: yup.string().trim().required('Full Name is required'),

      // ...(isShipping && {
      //   isAlternateTelephone: yup.boolean(),
      //   alternateTelephone: yup
      //     .string()
      //     .trim()
      //     .when('isAlternateTelephone', {
      //       is: true,
      //       then: (schema) =>
      //         schema
      //           .required('Phone number is required')
      //           .matches(phoneRegex, 'Phone number is not valid')
      //           .test(
      //             'len',
      //             'Phone Number Must be exactly 10 characters',
      //             (val: any) => val?.length === 10
      //           ),
      //       otherwise: (schema) => schema.notRequired().nullable(),
      //     }),
      // }),

      pincode: yup
        .number()
        .nullable()
        .typeError('Please enter valid zip code.')
        .test('len', 'Zip Code Must be exactly 6 characters', (val: any) => {
          return `${val}`.length == 6;
        })
        .label('Zip Code')
        .test(
          'pincode',
          'Please enter valid pincode',
          (pincode) =>
            !pincode ||
            dispatch(fetchStateAndCity(pincode)).then(
              (response: any) => response.payload?.code == 200
            )
        ),
      city: yup.string().required().label('City'),
      state: yup.string().required().label('State'),
      society: yup.string().required().label('Society'),
      area: yup.string().required().label('Area'),
      landmark: yup.string().nullable(),
    });
  };

  interface FormValues {
    firstName: string;
    telephone: number;
    pincode: number;
    society: string;
    area: string;
    landmark: string;
    city: string;
    state: string;
    isAlternateTelephone?: boolean;
    alternateTelephone?: number;
  }

  useEffect(() => {
    if (open) {
      ref?.current?.resetForm();
    }
  }, [open]);

  const getCityAndState = (pincode: any) => {
    dispatch(fetchStateAndCity(pincode)).then((res: any) => {
      if (res.payload?.code == 200) {
        ref.current.handleChange('state')(res.payload.data.result.state);
        ref.current.handleChange('city')(res.payload.data.result.city);
      }
    });
  };

  return (
    <Formik
      innerRef={ref}
      initialValues={{
        firstName: initValues?.firstname
          ? initValues?.firstname + ' ' + initValues?.lastname
          : '',
        telephone: initValues?.telephone || '',
        ...(isShipping && {
          isAlternateTelephone:
            initValues?.isAlternateTelephone === 'false' ||
              initValues?.isAlternateTelephone === false
              ? false
              : true,
          alternateTelephone: initValues?.alternateTelephone || '',
        }),
        pincode: initValues?.postcode || '',
        society: initValues?.address_1 || '',
        area: initValues?.address_2 || '',
        landmark: initValues?.address_3 || '',
        city: initValues?.city || initValues?.pincodeDetails?.city || '',
        state: initValues?.state || initValues?.pincodeDetails?.state || '',
      }}
      onSubmit={(values) => {
        const [firstname = '', lastname = ''] = values.firstName
          .trim()
          .split(' ', 2);

        handleSubmit({
          ...values,
          firstname,
          lastname,
          address_id: initValues?.address_id || '',
          landmark: values?.landmark || ' ',
        });
      }}
      validationSchema={getValidationSchema}
      validateOnChange
      enableReinitialize
    >
      {({
        values,
        errors,
        touched,
        isValid,
        handleChange,
        handleSubmit,
        setFieldValue,
      }: FormikProps<FormValues>) => (
        <>
          <Form>
            <div
              className={`${styles['billing-address-section']} px-4 pt-5 md:px-0 md:pt-0`}
            >
              <div className={styles['leftcontent']}>
                <div className={styles['input-group']}>
                  <label className={styles['field__label']}>
                    Full Name <span>*</span>
                  </label>
                  <Field
                    type="text"
                    name="firstName"
                    maxLength={100}
                    placeholder="Full Name*"
                    className={`${styles['field__input']}`}
                    id="register_firstName"
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const str = text.replace(/[^a-zA-Z ]/g, '');
                      handleChange('firstName')(str);
                    }}
                  />
                  {errors.firstName && touched.firstName && (
                    <p
                      id="reg_form_mobile"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.firstName}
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

                {isShipping &&
                  (values.isAlternateTelephone ? (
                    <div
                      className={`${styles['input-group']} ${!values.isAlternateTelephone ? '' : '!mb-4'}`}
                    >
                      <label className={styles['field__label']}>
                        Alternate Mobile No.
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
                    <Button
                      variant={'link'}
                      className="p-0 text-base text-primaryBg mb-1 no-underline u"
                    >
                      <div
                        className={styles['add-number-link']}
                        onClick={() =>
                          setFieldValue('isAlternateTelephone', true)
                        }
                      >
                        + Add Alternate Phone Number
                      </div>
                    </Button>
                  ))}

                <div
                  className={`${styles['input-group']} ${isShipping ? '' : '!mt-4'}`}
                >
                  <label className={styles['field__label']}>
                    Postal Code <span>*</span>
                  </label>
                  <Field
                    type="text"
                    maxLength={6}
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const numericValue = text.replace(/[^0-9]/g, '');
                      numericValue.length === 6 &&
                        getCityAndState(numericValue);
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
                  <div className="flex justify-between items-center gap-4 w-full">
                    <div className="w-1/2">
                      <label className={styles['field__label']}>City</label>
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
                    <div className="w-1/2">
                      <label className={styles['field__label']}>State</label>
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
                    Area Address <span>*</span>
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
                  <label className={styles['field__label']}>Landmark</label>
                  <Field
                    type="text"
                    placeholder="Landmark"
                    name="landmark"
                    className={`${styles['field__input']}`}
                    id="register_landmark"
                  />
                </div>
                <div className={styles['cart-login-btn']}>
                  <Button
                    onClick={() => handleSubmit()}
                    variant='ws'
                    type="button"
                    disabled={!isValid}
                    className="mt-5 md:mt-2 md:w-28"
                  >
                    {initValues?.address_id ? 'UPDATE' : 'ADD'}
                  </Button>
                </div>
              </div>
            </div>
          </Form>
        </>
      )}
    </Formik>
  );
};

export default AddressForm;
