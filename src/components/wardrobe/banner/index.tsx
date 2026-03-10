import { Field, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { modularWardrobeForm } from '@/store/features/crmSlice';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import moduleKitchenStyle from './style.module.scss';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';

interface BannerProps {
  slug: any;
  modalVisible: boolean;
  handleModal: () => void;
  thankVisibility: () => void;
  // data: React.ReactNode[];
}
const initialValues = {
  fullname: '',
  email: '',
  phone: '',
  city: '',
};
const validationSchema = yup.object().shape({
  fullname: yup.string().trim().required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  city: yup.string().trim().required(' '),
  phone: yup
    .string()
    .trim()
    .required('Phone number is required')
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    })
    .nullable(),
});
const Banner: React.FC<BannerProps> = ({
  slug,
  modalVisible,
  handleModal,
  thankVisibility,
}) => {
  //  ------ talk-designer modal start -------

  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isDisabled, setDisabled] = useState(false);
  const [init, setInit] = useState(initialValues);
  const dispatch = useDispatch<AppDispatch>();
  console.log(loading, isDisabled);
  let category = 'moduler';
  category = slug?.includes('sliding') ? 'sliding' : category;
  category = slug?.includes('hinged') ? 'hinged' : category;
  category = slug?.includes('walk') ? 'walk' : category;

  const toggleVisibility = (e?: any) => {
    e?.preventDefault();
    setIsVisible(!isVisible);
    setInit(initialValues);
    handleModal();
  };
  useEffect(() => {
    if (modalVisible) {
      setIsVisible(false);
      setInit(initialValues);
    } else setIsVisible(true);
  }, [modalVisible]);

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
      const response: any = await dispatch(modularWardrobeForm(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
        resetForm();
        thankVisibility();
      } else setErrMsg('Error in submitting data. Please try again.');

      if (response?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', formData.phone, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };
  //  ------ talk-designer modal end -------
  return (
    <>
      <section
        className={`${moduleKitchenStyle.modularBannerSection} ${moduleKitchenStyle[category]}`}
      >
        <div className={moduleKitchenStyle.bannerContent}>
          <div className=''>
            {slug?.includes('modular') && (
              <div className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'>
                Perfect <h1 className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'>Modular Wardrobe Designs</h1>
              </div>
            )}
            {slug?.includes('sliding') && (
              <div className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'>
                Perfect <h1 className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'> Sliding Wardrobe Designs</h1>
              </div>
            )}
            {slug?.includes('hinged') && (
              <div className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'>
                Perfect <h1 className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'> Hinged Wardrobes</h1>
              </div>
            )}
            {slug?.includes('walk') && (
              <div className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'>
                Perfect <h1 className='font-redhatMedium text-xl md:text-3xl tracking-wide text-white'> Walk In Wardrobes</h1>{' '}
              </div>
            )}
            <p className='text-sm font-redhatRegular tracking-wide text-white'>for your bedroom</p>

            <Button
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 86,
                    notes:
                      'Lead from CTA Label: Modular Wardrobe Designs',
                  })
                )
              }
              className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
            >
              Talk To A Designer
            </Button>

          </div>
        </div>
      </section>

      {/* ------ talk-designer modal start ------- */}
      <div
        className={`${moduleKitchenStyle.modalOverlay} ${isVisible ? moduleKitchenStyle.hide : moduleKitchenStyle.show}`}
      ></div>
      {!isVisible && (
        <div
          className={`${moduleKitchenStyle.talkDesignerModal} ${moduleKitchenStyle.show}`}
        >
          <div className={moduleKitchenStyle.talkDesignerModalInner}>
            <div className={`wdRow ${moduleKitchenStyle.modalRow}`}>
              <div
                className={`wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6 ${moduleKitchenStyle.modalCol} ${moduleKitchenStyle.modalColNone}`}
              >
                <div className={moduleKitchenStyle.modalImg}>
                  <WsStaticImage
                    src={'/images/module-kitchen/td-modal-banner-img.png'}
                    width={300}
                    height={300}
                    alt="td-modal-banner-img.png"
                  />
                </div>
              </div>
              <div
                className={`wdCol-lg-6 wdCol-md-6 wdCol-sm-12 wdCol-12 ${moduleKitchenStyle.modalCol}`}
              >
                <div className={moduleKitchenStyle.modalForm}>
                  <div className={moduleKitchenStyle.modalFormTitle}>
                    <h2>Talk to a Designer</h2>
                    <p>Get FREE consultation with our experts.</p>
                  </div>
                  <Formik
                    initialValues={init}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                  >
                    {({ values, errors, touched, setFieldValue }) => (
                      <Form>
                        <ul>
                          <li>
                            <Field
                              type="text"
                              placeholder="Full Name"
                              name="fullname"
                              id="fullname"
                              value={values.fullname}
                              onChange={(e: any) => {
                                const text = e.target.value;
                                const str = text.replace(/[^a-zA-Z ]/g, '');
                                setFieldValue('fullname', str);
                              }}
                              className={`${moduleKitchenStyle['formControl']} ${errors.fullname && touched.fullname && moduleKitchenStyle['text-error']}`}
                            />
                            {errors.fullname && touched.fullname && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide your name.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              type="text"
                              placeholder="Phone No."
                              name="mobile"
                              value={values.phone}
                              maxLength={10}
                              onChange={(e: any) => {
                                const text = e.target.value.replace(
                                  /[^0-9]/g,
                                  ''
                                );
                                text.length < 11 &&
                                  setFieldValue('phone', text);
                              }}
                              className={`${moduleKitchenStyle['formControl']} ${errors.phone && touched.phone && moduleKitchenStyle['text-error']}`}
                              id="phone"
                            />
                            {errors.phone && touched.phone && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide 10 digit mobile no.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              autoComplete=""
                              type="email"
                              id="email"
                              value={values.email}
                              name="email"
                              placeholder="Email Id"
                              className={`${moduleKitchenStyle['formControl']} ${errors.email && touched.email && moduleKitchenStyle['text-error']}`}
                            />
                            {errors.email && touched.email && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please provide your valid email.
                              </p>
                            )}
                          </li>
                          <li>
                            <Field
                              as="select"
                              name="city"
                              value={values.city}
                              id="city"
                              className={`${moduleKitchenStyle['formControl']} ${errors.city && touched.city && moduleKitchenStyle['text-error']}`}
                            >
                              <option value="" disabled selected>
                                Select City
                              </option>
                              <option value="bangalore">Bangalore</option>
                              <option value="delhi">Delhi</option>
                              <option value="gurugram">Gurugram</option>
                              <option value="noida">Noida</option>
                              <option value="ghaziabad">Ghaziabad</option>
                              <option value="jaipur">Jaipur</option>
                              <option value="udaipur">Udaipur</option>
                              <option value="hyderabad">Hyderabad</option>
                              <option value="chennai">Chennai</option>
                              <option value="mumbai">Mumbai</option>
                              <option value="pune">Pune</option>
                            </Field>
                            {errors.city && touched.city && (
                              <p className={moduleKitchenStyle['error-block']}>
                                Please Select a city
                              </p>
                            )}
                            {errMsg && (
                              <p className={moduleKitchenStyle['error-block']}>
                                {errMsg}
                              </p>
                            )}
                          </li>
                        </ul>

                        <div className={moduleKitchenStyle.FormBtn}>
                          <Button
                            onClick={() =>
                              dispatch(
                                setConsultationModalState({
                                  sourceId: 86,
                                  notes:
                                    'Lead from CTA Label: Modular Wardrobe Designs',
                                })
                              )
                            }
                            className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
                          >
                            Talk To A Designer
                          </Button>
                        </div>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
          <div
            className={moduleKitchenStyle.closeIcn}
            onClick={toggleVisibility}
          >
            <WsStaticImage
              src={'/images/module-kitchen/modal-close-icn.svg'}
              width={24}
              height={24}
              alt="modal-close-icn.svg"
            />
          </div>
        </div>
      )}
      {/* ------ talk-designer modal end ------- */}
    </>
  );
};

export default Banner;
