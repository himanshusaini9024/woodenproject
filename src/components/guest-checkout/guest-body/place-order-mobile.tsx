import { AppDispatch } from '@/store';
import { addCartLead, customerJourenyDetails } from '@/store/features/crmSlice';
import {
  getGuestDetails,
  setGuestDetails,
  setIsContinued,
} from '@/store/features/guestSlice';
import { phoneRegex } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import { Field, Form, Formik, FormikProps } from 'formik';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from 'yup';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface props {
  totals: any;
  items: any;
  pincode: any;
  city: any;
  state: any;
}
const PlaceOrderModal: React.FC<props> = ({
  items,
  totals,
  pincode,
  city,
  state,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const guestDetails = useSelector(getGuestDetails);
  const validationSchema = yup.object({
    firstname: yup
      .string()
      .trim()
      .required('Full Name is required')
      .matches(/^[a-zA-Z\s]*$/, 'Full Name must only contain letters.'),
    telephone: yup
      .string()
      .trim()
      .required('Phone number is required')
      .matches(phoneRegex, 'Phone number is not valid')
      .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
        return val?.length === 10;
      })
      // .test(
      //   'telephone',
      //   'User Already Exists',
      //   (telephone) =>
      //     !telephone ||
      //     dispatch(isUserAlreadyPresent(telephone)).then((response: any) => {
      //       return (
      //         response.payload?.code == 200 &&
      //         Object.keys(response.payload?.data?.user).length == 0
      //       );
      //     })
      // )
      .nullable(),
  });

  interface FormValues {
    firstname: string;
    telephone: number;
  }
  const addlead = async (fields: any) => {
    try {
      if (!localStorage.getItem('cartLeadTemp')) {
        localStorage.setItem('cartLeadTemp', '11');

        // Find the total amount value
        const amt =
          totals?.find((val: any) => val.code === 'total')?.value ?? 0;

        // Prepare the post object with necessary data
        const post: any = {
          city,
          state,
          pincode,
          amountPaid: amt ?? 0,
          name: fields.firstname,
          telephone: fields.telephone,
          quantity: items?.map((u: any) => u.quantity).join(','),
          productId: items?.map((u: any) => u.product_id).join(','),
          comboId: items?.map((u: any) => u.comboId ?? 0).join(','),
          items,
        };

        try {
          // Dispatch the addCartLead action and wait for the result
          const res: any = await dispatch(addCartLead(post));

          // Check if the response is successful (code 200)
          if (res?.payload?.code === 200) {
            const leadId = res?.payload?.data?.data?.leadId;

            // If leadId exists, store it in localStorage
            if (leadId) {
              localStorage.setItem('cartLead', leadId);
            }
            if (res?.payload?.data?.data?.leadId) {
              setCookie('leadIdjour', res?.payload?.data?.data?.leadId, {
                maxAge: 1 * 24 * 60 * 60,
                path: '/',
              });
              setCookie('leadIdjourMob', post.telephone, {
                maxAge: 1 * 24 * 60 * 60,
                path: '/',
              });
            }
            // Proceed to the next steps only if leadId is available
            if (leadId) {
              const journeyRaw = sessionStorage.getItem('customerJourney');
              const customerJourney = journeyRaw ? JSON.parse(journeyRaw) : [];

              const customerJourneyData = {
                lead_mobile: post.telephone,
                journeyData: customerJourney,
                lead_id: leadId,
              };

              // Dispatch the customerJourneyDetails action
              await dispatch(customerJourenyDetails(customerJourneyData));
            }
          } else {
            // Handle failure: you can set some error message or logging
            console.error('Failed to add cart lead:', res?.payload?.message);
          }
        } catch (error: any) {
          // Handle any unexpected errors
          console.error(
            'Error occurred while adding cart lead:',
            error?.message
          );
        } finally {
          // Clean up by removing 'cartLeadTemp' from localStorage
          localStorage.removeItem('cartLeadTemp');
        }
      }
    } catch (error) {
      console.error('addlead', error);
    }
  };
  return (
    <Formik
      initialValues={{
        firstname: guestDetails.firstname || '',
        telephone: guestDetails.telephone || '',
      }}
      onSubmit={(formData) => {
        dispatch(setIsContinued(true));
        dispatch(
          setGuestDetails({
            ...guestDetails,
            ...formData,
          })
        );
        addlead(formData);
        router.push('/guest');
      }}
      validationSchema={validationSchema}
      validateOnChange
      enableReinitialize
    >
      {({ errors, touched, handleChange }: FormikProps<FormValues>) => (
        <>
          <Form>
            <div className={styles['leftcontent']}>
              <div className={styles['input-group']}>
                <label className={styles['field__label']}>
                  Full Name <span>*</span>
                </label>
                <div className={styles['input-field-right']}>
                  <Field
                    type="text"
                    name="firstname"
                    id="register_firstname"
                    placeholder="Full Name"
                    className={`${styles['field__input']}`}
                    onChange={(e: any) => {
                      const text = e.target.value;
                      const str = text.replace(/[^a-zA-Z ]/g, '');
                      handleChange('firstname')(str);
                    }}
                  />
                  {errors.firstname && touched.firstname && (
                    <p
                      id="reg_form_mobile"
                      className={`${styles['error-block']} ${styles['small']}`}
                    >
                      {errors.firstname}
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
              <div className={styles['cart-login-btn']}>
                <WsButton
                  className={`${styles['cart_btn-md']} ${styles['btn']} ${styles['btn-warning']}`}
                  type="submit"
                  style={{ width: '100%', marginLeft: 0 }}
                >
                  CONTINUE
                </WsButton>
              </div>
            </div>
          </Form>
        </>
      )}
    </Formik>
  );
};

export default PlaceOrderModal;
