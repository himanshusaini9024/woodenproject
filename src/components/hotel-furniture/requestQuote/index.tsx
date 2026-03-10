import { Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';
;
import { AppDispatch } from '@/store';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import { hotelFurnitureLead } from '@/store/features/crmSlice';
import Image from 'next/image';
import { closeRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  rooms: '',
  pincode: '',
  project: '',
  notes: '',
  sourceId: 40,
};

const validationSchema = yup.object().shape({
  fullname: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  mobile: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
  pincode: yup
    .string()
    .trim()
    .required(' ')
    .test('len', ' ', (val: any) => {
      return val?.length === 6;
    }),
  notes: yup.string().trim().required(' '),
});
export default function RequestQuote() {
  //  ------ talk-designer modal start -------

  // const [isVisible, setIsVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [isSubmit, setSubmit] = useState(true);
  const [errMsg, setErrMsg] = useState('');
  const [init, setInit] = useState(initialValues);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    // if (modalVisible) setIsVisible(false);
    // else setIsVisible(true);
    setInit(initialValues);
    setSubmit(false);
    console.log(errMsg);
  }, []);


  const toggleVisibility = (e?: any) => {
    e?.preventDefault();
    setInit(initialValues);
    dispatch(closeRequestQuoteModal())
  };
  console.log(toggleVisibility)

  const handleSubmit = async (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setLoading(true);
    setDisabled(true);
    try {

      setSubmitting(false);
      const response: any = await dispatch(hotelFurnitureLead(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
        resetForm();
        setSubmit(true);
        setTimeout(() => {
          setSubmit(false);
          dispatch(closeRequestQuoteModal())
        }, 4000);
      } else setErrMsg('Error in submitting data. Please try again.');
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };
  return (
    <>
      {/* ------ talk-designer modal start ------- */}

      {!isSubmit && (
        <>
          <div className='md:flex justify-between gap-8 items-center'>
            <div className='hidden md:block w-full md:w-1/2'>
              <Image src='/images/hotel-furniture/signup.jpg' alt="Login/Register Image" width={400} height={500} className='w-auto h-auto' />
            </div>
            <div className='md:w-1/2 flex-none'>
              <div className='mb-5'>
                <p className='font-pangrammedium text-font20 md:text-font26 text-secondarytext mb-1'>Get Free Consultation</p>
                <p className='text-left text-xs md:text-font14 text-secondary600 font-pangramregular mb-2 block'>We'll back to you with 24 hours</p>
                <span className='block w-20 border border-primaryBg'></span>
              </div>
              <Formik
                initialValues={init}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
              >
                {({ errors, touched, setFieldValue }) => (
                  <Form>

                    <div className='mb-5'>
                      <Input
                        type='text'
                        placeholder='Full Name'
                        id='fullname'
                        className={` { errors.fullname && touched.fullname ? 'text-error' : ''}`}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const text = e.target.value;
                          const str = text.replace(/[^a-zA-Z ]/g, '');
                          setFieldValue('fullname', str);
                        }}
                      />

                      {errors.fullname && touched.fullname && (
                        <p className='text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1'>
                          Please Provide Your Name
                        </p>
                      )}
                    </div>
                    <div className='mb-5'>
                      <Input type="tel" placeholder='Mobile No.' maxLength={10}
                        className={`${errors.mobile && touched.mobile ? ['text-error'] : ''}`}
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const str = text.replace(/[^0-9]/g, '');
                          setFieldValue('mobile', str);
                        }} />
                      {errors.mobile && touched.mobile && (
                        <p className='text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1'>
                          Please Provide Valid 10 Digit Mobile No.
                        </p>
                      )}
                    </div>


                    <div className='mb-5'>
                      <Textarea placeholder='Enter Message Here' className='resize-none' />
                      {errors.notes && touched.notes && (
                        <p className='text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1'>
                          Please write some comments regarding your feedback.
                        </p>
                      )}
                    </div>

                    <WsButton
                      type="submit"
                      className="btn btn-primary"
                      isLoading={loading}
                      disabled={isDisabled}
                    >
                      Submit Now
                    </WsButton>

                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </>
      )}

      {/* ------ talk-designer modal end ------- */}
    </>
  );
};

