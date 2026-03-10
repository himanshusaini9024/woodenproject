import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';
import { AppDispatch } from '@/store';
import { supportForm } from '@/store/features/crmSlice';
import { getOrderbyid } from '@/store/features/orderSlice';
import {
  fullNameRegex,
  phoneRegex,
  email as testEmail,
} from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import WsStaticImage from '../common/WsStaticImage';

const WsButton = dynamic(() => import('../common/WsButton'));
const WsSelect = dynamic(() => import('@/components/common/WsSelect'));
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));

const initialValues = {
  fullname: '',
  email: '',
  mobile: '',
  reason: '',
  subReason: '',
  orderId: '',
  notes: '',
};

const validationSchema = yup.object().shape({
  fullname: yup
    .string()
    .trim()
    .required(' ')
    .matches(fullNameRegex, 'Invalid name'),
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
      return val?.length == 10;
    }),
});

const ComplaintForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [reason, setReason] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDisabled, setDisabled] = useState(false);
  const [isSuccess, setSuccess] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [orderProducts, setOrderProducts] = useState<any[]>([]);
  const [selectedProductName, setSelectedProductName] = useState('');
  const [selectedProductDetails, setSelectedProductDetails] = useState();

  const handleProductSelect = (productId: string) => {
    const selectedProduct = orderProducts.find(
      (product: any) => product.productId === productId
    );

    if (selectedProduct) {
      setSelectedProductName(selectedProduct.name);
      setSelectedProductDetails(selectedProduct.productDetails);
    }
  };

  const options = [
    { value: '', label: '--Select Reasons--' },
    { value: 'Website_Feedback', label: 'Website Feedback' },
    { value: 'Order_Related_Query', label: 'Order Related Query' },
  ];

  const options2 = [
    { label: 'Delivery Related Concern', value: 'Delivery Related Concern' },
    {
      label: 'Delivered Product - Related concern',
      value: 'Delivered Product - Related concern',
    },
    { label: 'Order Cancellation', value: 'Order Cancellation' },
  ];

  const handleSelect = (selectedValues: string | string[]) => {
    setReason(selectedValues?.toString());
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setAttachments(files ? Array.from(files) : []);
  };

  const checkOrder = async (orderId: number, email: string, phone?: number) => {
    const post = {
      orderId,
      phone: phone ? phone : null,
      email: email?.match(testEmail) ? email : '',
    };

    const response: any = await dispatch(getOrderbyid(post));
    if (response?.payload?.code === 200 || response?.code === 200) {
      const orderDetails =
        response?.data?.details || response?.payload?.data?.details;

      if (
        orderDetails?.order_id === orderId ||
        orderDetails?.order_id == orderId
      ) {
        // Set products
        setOrderProducts(orderDetails.product || []);
        return true;
      }
    }

    setErrMsg(
      `On This Email Id, ${orderId} (Order Id) is not Available on Our Record!`
    );
    setTimeout(() => setErrMsg(''), 8000);
    setOrderProducts([]);
    return false;
  };

  const handleSubmit = async (
    values: any,
    { setSubmitting, resetForm }: any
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
          setReason('');
          setSuccess(true);
        } else setErrMsg('Error in submitting data. Please try again.');
        if (response?.payload?.data?.data?.leadId) {
          setCookie('leadIdjour', response?.payload?.data?.data?.leadId, {
            maxAge: 86400,
            path: '/',
          });
          setCookie('leadIdjourMob', values.mobile, {
            maxAge: 86400,
            path: '/',
          });
        }
        setTimeout(() => {
          setErrMsg('');
          setSuccess(false);
        }, 8000);
      }
      if (values?.reason === 'Order_Related_Query') {
        console.log('values', values);
        const verifiedOrder = await checkOrder(values.orderId, values.email , values.mobile);
        if (!verifiedOrder) return;
        const formData = new FormData();
        // const customFields = { cf_order_id: parseInt(values?.orderId || '') };
        const customFields = {
          cf_order_id: parseInt(values?.orderId || ''),
          cf_product_name: selectedProductName,
          cf_material_code: selectedProductDetails?.material_code,
          cf_product_category796083: selectedProductDetails?.primary_category,
          cf_product_subcategory: selectedProductDetails?.primary_category,
        };

        formData.append('custom_fields', JSON.stringify(customFields));
        formData.append('email', values.email);
        formData.append('subject', values.Subject);
        formData.append('description', values.notes);
        formData.append('status', '2');
        formData.append('priority', '1');
        formData.append('type', values.subReason);
        attachments.forEach((file) => formData.append('attachments', file));
        await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/create-ticket`,
          {
            method: 'POST',
            body: formData,
          }
        );
        resetForm();
        setReason('');
        setSuccess(true);
      }
    } catch (error) {
      console.error('Submit error', error);
    }
    setLoading(false);
    setTimeout(() => setDisabled(false), 8000);
  };

  return (
    <>
      <BreadCrumbs isSetPath />
      <section className="relative py-20 bg-gradient-to-b from-gray-50 via-white to-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">
              Need Help or Want to Share Feedback?
            </h1>
            <p className="text-gray-500 text-lg">
              We appreciate your thoughts and are here to assist you anytime.
            </p>
          </div>

          <div className="backdrop-blur-lg bg-white/70 shadow-xl border border-gray-200 rounded-2xl p-10 transition hover:shadow-2xl duration-300">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, setFieldValue, handleChange }) => (
                <Form className="space-y-8">
                  {/* Fullname + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-medium text-gray-700">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="fullname"
                        placeholder="Enter your full name"
                        className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 text-gray-800 placeholder-gray-400 ${
                          errors.fullname && touched.fullname
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        onChange={(e: any) => {
                          const sv = e.target.value.replace(/[^a-zA-Z ]/g, '');
                          handleChange('fullname')(sv);
                        }}
                      />
                      {errors.fullname && touched.fullname && (
                        <p className="text-sm text-red-500 mt-1">
                          Please provide your name.
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="font-medium text-gray-700">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 text-gray-800 ${
                          errors.email && touched.email
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.email && touched.email && (
                        <p className="text-sm text-red-500 mt-1">
                          Please provide a valid email.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Mobile + Reason */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-medium text-gray-700">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="mobile"
                        type="number"
                        placeholder="Enter your Mobile number "
                        className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 ${
                          errors.mobile && touched.mobile
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        onChange={(e: any) => {
                          const mb = e.target.value.replace(/[^0-9]/g, '');
                          mb.length < 11 && handleChange('mobile')(mb);
                        }}
                      />
                      {errors.mobile && touched.mobile && (
                        <p className="text-sm text-red-500 mt-1">
                          Please provide a valid phone number.
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="font-medium text-gray-700">
                        Reason <span className="text-red-500">*</span>
                      </label>
                      <WsSelect
                        label="Select Reason"
                        options={options}
                        onSelect={(val: any) => {
                          handleSelect(val);
                          setErrMsg('');
                          setFieldValue('reason', val);
                        }}
                      />
                      {errors.reason && touched.reason && (
                        <p className="text-sm text-red-500 mt-1">
                          Please select reason.
                        </p>
                      )}
                    </div>
                  </div>

                  {reason === 'Order_Related_Query' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-medium text-gray-700">
                            Reason Sub Type
                          </label>
                          <WsSelect
                            label="Select Sub Type"
                            options={options2}
                            onSelect={(val: any) =>
                              setFieldValue('subReason', val)
                            }
                          />
                        </div>
                        <div>
                          <label className="font-medium text-gray-700">
                            Order ID <span className="text-red-500">*</span>
                          </label>
                          <Field
                            name="orderId"
                            type="number"
                            placeholder="Enter Order ID"
                            className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 ${
                              errors.orderId && touched.orderId
                                ? 'border-red-500'
                                : 'border-gray-300'
                            }`}
                            onBlur={async (
                              e: React.FocusEvent<HTMLInputElement>
                            ) => {
                              const orderId = e.target.value;
                              if (orderId) {
                                const formEmail = (
                                  document.querySelector(
                                    'input[name="email"]'
                                  ) as HTMLInputElement
                                )?.value;
                                const formNumber = (
                                  document.querySelector(
                                    'input[name="mobile"]'
                                  ) as HTMLInputElement
                                )?.value;

                                // const post = {
                                //   orderId,
                                //   phone: '',
                                //   email: 'daksh@gmail.com',
                                // };
                                // // const response: any = await fetch(
                                // //   `http://localhost:7001/api/v1/orderbyid`,
                                // //   {
                                // //     method: 'POST',
                                // //     headers: {
                                // //       'Content-Type': 'application/json',
                                // //     },
                                // //     body: JSON.stringify(post),
                                // //   }
                                // // );
                                // const response: any = await dispatch(
                                //   getOrderbyid(post)
                                // );

                                // const data =
                                //   response?.payload?.data?.details ||
                                //   response?.data?.details;

                                // console.log('data', data);
                                const orderData = await checkOrder(
                                  Number(orderId),
                                  formEmail,
                                  formNumber
                                );
                                console.log('orderData', orderData);
                                // if (orderData && orderData.product?.length) {
                                //   setOrderProducts(orderData.product); // set products
                                //   setErrMsg('');
                                // } else {
                                //   setOrderProducts([]);
                                // }
                              }
                            }}
                          />

                          {errors.orderId && touched.orderId && (
                            <p className="text-sm text-red-500 mt-1">
                              Please enter a valid order ID.
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="font-medium text-gray-700">
                            Select Product
                          </label>
                          <WsSelect
                            label="Select Product"
                            options={
                              orderProducts.length > 0
                                ? orderProducts.map((p: any) => ({
                                    label: p.name,
                                    value: p.productId,
                                  }))
                                : [{ label: 'No products found', value: '' }]
                            }
                            onSelect={handleProductSelect}
                          />
                        </div>
                        <div>
                          <label className="font-medium text-gray-700">
                            Subject <span className="text-red-500">*</span>
                          </label>
                          <Field
                            name="Subject"
                            type="text"
                            placeholder="Enter Order Subject"
                            className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 ${
                              errors.orderId && touched.orderId
                                ? 'border-red-500'
                                : 'border-gray-300'
                            }`}
                          />
                          {errors.orderId && touched.orderId && (
                            <p className="text-sm text-red-500 mt-1">
                              Please enter a valid order ID.
                            </p>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-medium text-gray-700">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <Field
                        as="textarea"
                        name="notes"
                        rows={4}
                        placeholder="Describe your issue or feedback..."
                        className={`mt-2 w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80 ${
                          errors.notes && touched.notes
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                      />
                      {errors.notes && touched.notes && (
                        <p className="text-sm text-red-500 mt-1">
                          Please provide your feedback.
                        </p>
                      )}
                      {errMsg && (
                        <p className="text-sm text-red-500 mt-1">{errMsg}</p>
                      )}
                    </div>
                    <div>
                      <label className="font-medium text-gray-700">
                        Attach File (Optional)
                      </label>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="mt-2 block w-full text-sm text-gray-700
                          file:mr-3 file:py-2.5 file:px-5 file:rounded-md 
                          file:border-0 file:text-sm file:font-medium 
                          file:bg-indigo-50  hover:file:bg-indigo-100 transition"
                      />
                      <p className="text-xs text-gray-400 mt-1">
                        Supported: .jpg, .jpeg, .png, .pdf | Max 2 MB
                      </p>
                    </div>
                  </div>

                  {isSuccess && (
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-700 text-center py-3 rounded-lg font-medium">
                      ✅ Thank you! We’ve received your complaint and will reply
                      within 24 hours.
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="text-center mt-8">
                    <WsButton
                      type="submit"
                      isLoading={loading}
                      disabled={isDisabled}
                    >
                      Submit Your Request
                    </WsButton>
                    <p className="text-gray-500 text-sm mt-4">
                      Or email us directly at{' '}
                      <a
                        href="mailto:support@woodenstreet.com"
                        className="text-secondarytext font-medium hover:underline"
                      >
                        support@woodenstreet.com
                      </a>
                    </p>
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          <div className="mt-16 border-t border-gray-200 pt-8 text-center ">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Customer Services
            </h3>
            <div className="flex flex-col backdrop-blur-lg transition hover:shadow-2xl border border-gray-200 bg-white md:flex-row justify-center items-center gap-6 rounded-xl p-8 shadow-inner">
              <WsStaticImage
                src="/images/help-desk.svg"
                alt="Help Desk"
                width="75"
                height="75"
                quality={75}
              />
              <p className="text-gray-600 max-w-md text-sm leading-relaxed">
                Need instant help? Visit our{' '}
                <Link
                  href={`${process.env.NEXT_PUBLIC_BASE_URL}/help-center`}
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Help Center
                </Link>{' '}
                to get quick answers to your questions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ComplaintForm;
