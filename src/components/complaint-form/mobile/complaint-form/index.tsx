import { AppDispatch } from '@/store';
import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import { supportForm, supportFormUnResolved } from '@/store/features/crmSlice';
import { getOrderbyid } from '@/store/features/orderSlice';
import {
  fullNameRegex,
  phoneRegex,
  email as testEmail,
} from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsSelect = dynamic(() => import('@/components/common/WsSelect'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));

interface ComplaintFormMobProps {
  // data: React.ReactNode[];
}
const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  reason: '',
  subReason: '',
  orderId: '',
  notes: '',
};
const initialValues2 = {
  orderId: '',
  notes: '',
};

const options = [
  { value: '', label: '--Select Reasons--' },
  { value: 'Website_Feedback', label: 'Website Feedback' },
  { value: 'Order_Related_Query', label: 'Order Related Query' },
];
const options2 = [
  { value: '', label: '--Select Reasons Sub Type--' },
  { value: 'order_tracking___delivery', label: 'Order Tracking & Delivery' },
  { value: 'defective_product', label: 'Defective Product' },
  { value: 'fabric/cushions_related', label: 'Fabric/Cushions Related' },
  { value: 'product_installation', label: 'Product Installation' },
  { value: 'wrong_product', label: 'Wrong Product' },
  { value: 'account_manage', label: 'Account Manage' },
  { value: 'warranty_claim', label: 'Warranty Claim' },
  { value: 'invoice_related', label: 'Payment & Invoice Related' },
  { value: 'callback_request', label: 'Callback Request' },
  { value: 'other_issues', label: 'Other Issues' },
];

const validationSchema = yup.object().shape({
  fullname: yup
    .string()
    .trim()
    .required(' ')
    .matches(fullNameRegex, 'Invalid email')
    .required(' '),
  email: yup.string().trim().matches(testEmail, 'Invalid email').required(' '),
  reason: yup.string().trim().required(' '),
  notes: yup.string().trim().required(' '),
  orderId: yup
    .string()
    .trim()
    .test('reason', ' ', (value: any, i) => {
      return i.parent.reason === 'Order_Related_Query'
        ? value?.trim()?.length > 0
        : true;
    }),
  mobile: yup
    .string()
    .trim()
    .required(' ')
    .nullable()
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
});
const validationSchema2 = yup.object().shape({
  notes: yup.string().trim().required(' '),
  orderId: yup.string().trim().required(' ').nullable(),
});

const ComplaintFormMob: React.FC<ComplaintFormMobProps> = () => {
  // sidebar
  const dispatch = useDispatch<AppDispatch>();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [reason, setReason] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageName, setImageName] = useState('');
  const [isSuccess, setSuccess] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const handleClose = () => {
    setIsOpen(false);
    setAgain();
  };
  const handleOpen = (e: any) => {
    e.preventDefault();
    setIsOpen(true);
    setAgain();
  };
  // sidebar 2
  const handleClose2 = () => {
    setIsOpen2(false);
    setAgain();
  };
  // const handleOpen2 = (e: any) => {
  //   e.preventDefault();
  //   setIsOpen2(true);
  //   setAgain();
  // };
  // sidebar

  const handleSelect = (selectedValues: string | string[]) => {
    setReason(selectedValues?.toString());
  };

  const setAgain = () => {
    setReason('');
    setErrMsg('');
    setImageName('');
    setLoading(false);
    setDisabled(false);
  };
  const [attachments, setAttachments] = useState<File[]>([]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setAttachments(Array.from(files)); // convert FileList to File[]
    } else {
      setAttachments([]); // if null, reset to empty array
    }
  };

  const handleSubmit = async (
    values: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setLoading(true);
    setDisabled(true);
    try {
      setSubmitting(false);
      if (values?.reason === 'Website_Feedback') {
        values.orderId = '';
        values.subReason = '';

        const response: any = await dispatch(supportForm(values));
        if (response?.payload?.code === 200 || response?.code === 200) {
          resetForm();
          setImageName('');
          setReason('');
          setSuccess(true);
        } else setErrMsg('Error in submitting data. Please try again.');

        if (response?.payload?.data?.data?.leadId) {
          setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
            maxAge: 1 * 24 * 60 * 60,
            path: '/',
          });
          setCookie('leadIdjourMob', values.mobile, {
            maxAge: 1 * 24 * 60 * 60,
            path: '/',
          });
        }
        setTimeout(() => {
          setErrMsg('');
          setSuccess(false);
        }, 8000);
      }
      if (values?.reason === 'Order_Related_Query') {
        const verifiedOrder = await checkOrder(values.orderId, values.email);
        console.log('verifiedOrder', verifiedOrder);
        if (!verifiedOrder) {
          const msg = `On This Email Id, ${values?.orderId} (Order Id) is not Available on Our Record !`;
          setErrMsg(msg);

          return;
        }
        const formData = new FormData();

        const customFields = {
          cf_order_id: parseInt(values?.orderId || ''),
        };
        formData.append('custom_fields', JSON.stringify(customFields));
        formData.append('email', values.email);
        formData.append('subject', values.notes);
        formData.append('description', values.notes);
        formData.append('status', '2');
        formData.append('priority', '1');
        formData.append('type', values.subReason);

        if (attachments && attachments.length > 0) {
          for (let i = 0; i < attachments.length; i++) {
            formData.append('attachments', attachments[i]);
          }
        }

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/create-ticket`,
          {
            method: 'POST',
            body: formData,
            // headers: {
            //   Authorization: `Bearer ${token}`,
            // },
          }
        );

        await res.json();
      }
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };
  const checkOrder = async (orderId: number, email: string) => {
    const post = {
      orderId,
      phone: '',
      email: email?.match(testEmail) ? email : '',
    };
    const response: any = await dispatch(getOrderbyid(post));
    if (response?.payload?.code === 200 || response?.code === 200) {
      if (
        response?.data?.details?.order_id === orderId ||
        response?.payload?.data?.details?.order_id === orderId
      )
        return true;
    }
    const msg = `On This Email Id, ${orderId} (Order Id) is not Available on Our Record !`;
    setErrMsg(msg);
    setTimeout(() => {
      setErrMsg('');
    }, 8000);
    return false;
  };
  const handleUnResolvedSubmit = async (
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
      const response: any = await dispatch(supportFormUnResolved(formData));
      if (response?.payload?.code === 200 || response?.code === 200) {
        resetForm();
        setImageName('');
        setReason('');
        setSuccess(true);
      } else setErrMsg('Error in submitting data. Please try again.');

      if (response?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', formData.mobile, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
      setTimeout(() => {
        setErrMsg('');
        setSuccess(false);
      }, 8000);
    } catch (error) {
      console.error('Account edit error', error);
    }
    setLoading(false);
    setTimeout(() => {
      setDisabled(false);
    }, 8000);
  };
  const readFile = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setImageName(file.name);
    }
  };

  return (
    <>
      {/* breadcrumb */}
      <BreadCrumbs isSetPath />
      {/* <section className={styles['breadcrumb-section']}><div className="container-1240"><div className={`${styles['breadcrumbs']}`}><ul><li><Link href="/" className={`${styles['bread-link']}`}>Home</Link></li><li><Linkhref="/customer-stories"className={`${styles['bread-link']} ${styles['active']}`}>Complaint Form</Link></li></ul></div></div></section> */}
      {/* cust-banner */}
      <section className={styles['complaint-section']}>
        <div className={styles['complaint-inner']}>
          <div className="container-1240 px-sm-0">
            <div className={styles['complaint-content']}>
              <ul className={styles['comp-tab']}>
                <li
                  className={`${styles['comp-tab-link']}`}
                  onClick={handleOpen}
                >
                  <h3>New Complaints or Feedbacks?</h3>
                  <p>We have your back</p>
                </li>
                {/* <li className={styles['comp-tab-link']} onClick={handleOpen2}>
                  <h3>Still have an unresolved complaint?</h3>
                  <p>
                    We're here to help. If your complaint is still unresolved,
                    reach out to us for a quick response.
                  </p>
                </li> */}
              </ul>
            </div>
            {isSuccess && (
              <p className={styles['message3']}>
                Thank you ! We have received your complaint. We will respond to
                it withing 24 hours.
              </p>
            )}
          </div>
        </div>
      </section>
      <WsSidebar
        title="New Complaint or Feedback"
        isOpen={isOpen}
        onClose={handleClose}
        mainSideBarClass="filter-mobile-sidebar"
      >
        <div className={styles['complaint-middle']}>
          <div className="wdRow">
            <div className="wdCol-md-12">
              <div className={styles['complaint-form']}>
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                  enableReinitialize
                >
                  {({ values, errors, touched, setFieldValue }) => (
                    <Form className={styles['form']}>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            type="text"
                            placeholder="Name"
                            name="fullname"
                            id="fullname"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const str = text.replace(/[^a-zA-Z ]/g, '');
                              setFieldValue('fullname', str);
                            }}
                            className={`${styles['field__input']} ${errors.fullname && touched.fullname ? styles['text-error'] : ''}`}
                          />
                          {errors.fullname && touched.fullname && (
                            <p className={styles['error-block']}>
                              Please provide your name.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            autoComplete=""
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Email Id"
                            className={`${styles['field__input']} ${errors.email && touched.email ? styles['text-error'] : ''}`}
                          />
                          {errors.email && touched.email && (
                            <p className={styles['error-block']}>
                              Please provide your valid email.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            type="text"
                            placeholder="Mobile No."
                            name="mobile"
                            value={values.mobile}
                            maxLength={10}
                            className={`${styles['field__input']} ${errors.mobile && touched.mobile ? styles['text-error'] : ''}`}
                            id="mobile"
                            onChange={(e: any) => {
                              const text = e.target.value;
                              const numericValue = text.replace(/[^0-9]/g, '');
                              setFieldValue('mobile', numericValue);
                            }}
                          />
                          {errors.mobile && touched.mobile && (
                            <p className={styles['error-block']}>
                              Please provide your valid phone number.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <div className={`cust-select field__select`}>
                            <WsSelect
                              options={options}
                              onSelect={(i: any) => {
                                handleSelect(i);
                                setErrMsg('');
                                setFieldValue('reason', i);
                              }}
                              label="--Select Reasons--"
                              className={
                                errors.reason && touched.reason
                                  ? 'text-error'
                                  : ''
                              }
                            />
                            {errors.reason && touched.reason && (
                              <p className={styles['error-block']}>
                                Please select reason.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      {reason === 'Order_Related_Query' && (
                        <>
                          <div className={styles['input-group']}>
                            <label className={styles['field__label']}>
                              Reason Sub Type
                            </label>
                            <div className={styles['input-field-right']}>
                              <div className={`cust-select field__select`}>
                                <WsSelect
                                  label="--Select Reasons Sub Type--"
                                  options={options2}
                                  onSelect={(i: any) =>
                                    setFieldValue('subReason', i)
                                  }
                                />
                              </div>
                            </div>
                          </div>
                          <div className={styles['input-group']}>
                            <label className={styles['field__label']}>
                              Order Id <span>*</span>
                            </label>
                            <div className={styles['input-field-right']}>
                              <Field
                                type="number"
                                id="orderId"
                                name="orderId"
                                placeholder="Order Id"
                                className={`${styles['field__input']} ${errors.orderId && touched.orderId ? styles['text-error'] : ''}`}
                              />
                              {errors.orderId && touched.orderId && (
                                <p className={styles['error-block']}>
                                  Please enter order ID.
                                </p>
                              )}
                            </div>
                          </div>
                        </>
                      )}
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <div className={styles['input-file-cust']}>
                            <input
                              type="file"
                              placeholder="Upload File"
                              multiple
                              id="UploadFile"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="w-full inline-block font-pangrammedium text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-lightgrayColor hover:file:bg-secondary300"
                            />
                            <span className={`${styles['choose-btn']}`}>
                              Choose Files
                            </span>
                            <p className={`${styles['file-return']}`}>
                              {imageName}
                            </p>
                          </div>
                          <p
                            className={`${styles['error-block']} ${styles['file-name']}`}
                          >
                            Choose file .jpg, .jpeg, .png, .bmp ,.mp4,.pdf .|
                            Max Size 2 Mb
                          </p>
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            as="textarea"
                            placeholder="Write Here..."
                            className={`${styles['field__input']} ${styles['field__textarea']} ${errors.notes && touched.notes ? styles['text-error'] : ''}`}
                            id="notes"
                            name="notes"
                          ></Field>
                          {errors.notes && touched.notes && (
                            <p className={styles['error-block']}>
                              Please write some comments regarding your
                              feedback.
                            </p>
                          )}
                          {errMsg?.trim() !== '' && (
                            <p className={styles['error-block']}>{errMsg}</p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group-btn']}>
                        <WsButton
                          type="submit"
                          isLoading={loading}
                          disabled={isDisabled}
                          className={`${styles['submit-btn']} btn-primary`}
                        >
                          Submit Your Request
                        </WsButton>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      </WsSidebar>
      <WsSidebar
        title="Have An Unresolved Complaint"
        isOpen={isOpen2}
        onClose={handleClose2}
        mainSideBarClass="filter-mobile-sidebar"
      >
        <div className={styles['complaint-middle']}>
          <div className="wdRow">
            <div className="wdCol-md-12">
              <div className={styles['complaint-form']}>
                <Formik
                  initialValues={initialValues2}
                  validationSchema={validationSchema2}
                  onSubmit={handleUnResolvedSubmit}
                  enableReinitialize
                >
                  {({ errors, touched }) => (
                    <Form className={styles['form']}>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            type="text"
                            name="orderId"
                            id="orderId"
                            placeholder="Order Id"
                            className={styles['field__input']}
                          />
                          {errors.orderId && touched.orderId && (
                            <p className={styles['error-block']}>
                              Please provide your complaint order id.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <Field
                            id="notes"
                            name="notes"
                            as="textarea"
                            placeholder="Your Comments"
                            className={`${styles['field__input']} ${styles['field__textarea']}`}
                          ></Field>
                          {errors.notes && touched.notes && (
                            <p className={styles['error-block']}>
                              Please write some comments regarding your
                              complaint.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className={styles['input-group']}>
                        <div className={styles['input-field-right']}>
                          <div className={styles['input-file-cust']}>
                            <Field
                              type="file"
                              accept="image/*"
                              placeholder="Select Reason"
                              name="Upload File"
                              id="UploadFile"
                              className={styles['field__input']}
                              onChange={readFile}
                            />
                            <span className={`${styles['choose-btn']}`}>
                              Choose Files
                            </span>
                            <p className={`${styles['file-return']}`}>
                              {imageName}
                            </p>
                          </div>
                          <p
                            className={`${styles['error-block']} ${styles['file-name']}`}
                          >
                            Choose file .jpg, .jpeg, .png, .bmp ,.mp4,.pdf .|
                            Max Size 2 Mb
                          </p>
                        </div>
                      </div>
                      {errMsg?.trim() !== '' && (
                        <p className={styles['error-block']}>{errMsg}</p>
                      )}
                      <div className={styles['input-group-btn']}>
                        <WsButton
                          type="submit"
                          isLoading={loading}
                          disabled={isDisabled}
                          className={`${styles['submit-btn']} btn-primary`}
                        >
                          Submit Your Request
                        </WsButton>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      </WsSidebar>
    </>
  );
};

export default ComplaintFormMob;
