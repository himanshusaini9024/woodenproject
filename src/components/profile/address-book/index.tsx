import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { checkPin } from "@/store/features/commonSlice";
import {
  addCustomerAddress,
  deleteCustomerAddress,
  getCustomerAddressData,
  updateCustomerAddress,
} from '@/store/features/customerAddressSlice';
import { phoneRegex, postRegex } from '@/utils/commonValidations';
import { capitalize } from "lodash";
import style from './style.module.scss';
const AddressCard = dynamic(() => import('./address'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  // Define the props for your component here
}
const validationSchema = yup.object().shape({
  customer_id: yup.number().required(' '),
  firstname: yup
    .string()
    .trim()
    .required('Please provide valid name')
    .matches(/^[a-zA-Z. ]+$/, 'Please provide valid name'),
  lastname: yup
    .string()
    .trim()
    .required('Please provide valid name')
    .matches(/^[a-zA-Z. ]+$/, 'Please provide valid name'),
  address1: yup.string().trim().required('Please provide House No'),
  address2: yup.string().trim().required('Please provide Society Name'),
  address3: yup.string().trim().required('Please provide Street Address'),
  postcode: yup
    .string()
    .trim()
    .required('Please provide 6 digit pincode')
    .matches(postRegex, 'Postcode is not valid')
    .test('len', 'Postcode Must be exactly 6 characters', (val: any) => {
      return val?.length === 6;
    }),
  telephone: yup
    .string()
    .trim()
    .nullable()
    .required('Please provide 10 digit mobile no.')
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone Number Must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
});

interface pincodeDetails {
  city?: string;
  state?: string;
  pincode?: string;
}


const AddressBook: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const initialValue = {
    customer_id: 0,
    firstname: '',
    lastname: '',
    address1: '',
    address2: '',
    address3: '',
    postcode: '',
    telephone: '',
  };
  const [error, setError] = useState('');
  const [userId, setuserId] = useState(0);
  const [edit, setEdit] = useState(false);
  const [message, setMessage] = useState('');
  const [address, setAddress] = useState([]);
  const [defaultId, setDefault] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [initialValues, setInitialValues] = useState(initialValue);
  const [isPinExist, setPinExist] = useState(true);
  const [pincodeDetails, setPinCodeDetails] = useState<pincodeDetails>({});


  useEffect(() => {
    const details: any = localStorage.getItem('customerDetails');
    if (details?.length > 0) {
      const id = JSON.parse(details)?.customer_id;
      setuserId(id);
      const post = initialValue;
      post.customer_id = id;
      setInitialValues(post);
      getCustomerAddress(id);
    }
  }, []);
  const getCustomerAddress = async (customer_id: number) => {
    setLoading(true);
    setChecked(false);
    await dispatch(getCustomerAddressData({ customer_id }))
      .then((res) => {
        if (res?.payload?.code == 200) {
          res?.payload?.data[0]?.myAddress &&
            setAddress(res?.payload?.data[0].myAddress);
          res?.payload?.data[0]?.address_id &&
            setDefault(res?.payload?.data[0].address_id);
        } else setError(res?.payload?.data.message || 'Something went wrong!!');
      })
      .catch((error) => {
        setError(error.message || 'Something went wrong!!');
      });
    setLoading(false);
  };
  const handleToggle = () => {
    const post = initialValue;
    post.customer_id = userId;
    setEdit(false);
    setChecked(false);
    setInitialValues(post);
    setIsVisible(!isVisible);
  };
  const onSubmit = (
    formData: any,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    try {
      setSubmitting(false);
      if (edit) updateAddress(formData);
      else addAddress(formData);
    } catch (error) {
      console.error('Account edit error', error);
    }
  };
  const addAddress = async (post: any) => {
    if (checked) post.shouldBeDefaultAddress = true;
    try {
      setLoading(true);
      const res = await dispatch(addCustomerAddress(post));
      if (res?.payload?.code == 200) {
        setIsVisible(!isVisible);
        getCustomerAddress(userId);
        setMsg('Added');
      } else {
        setError(res?.payload?.message || 'Something went wrong!!');
      }
    } catch (error) {
      setError('Something went wrong!!');
    }
    setLoading(false);
  };
  const updateAddress = async (post: any) => {
    const { address1, address2, address3, ...remain } = post;
    remain.address_1 = address1;
    remain.address_2 = address2;
    remain.address_3 = address3;
    if (checked) {
      remain.defaultAddressId = post.address_id;
      remain.shouldBeDefaultAddress = true;
    }
    try {
      setLoading(true);
      const res = await dispatch(
        updateCustomerAddress({
          data: remain,
          id: `?addressId=${post.address_id}`,
        })
      );
      if (res?.payload?.code == 200) {
        setEdit(false);
        setIsVisible(!isVisible);

        getCustomerAddress(userId);
        setMsg('Updated');
      } else {
        setError(res?.payload?.message || 'Something went wrong!!');
      }
    } catch (error) {
      setError('Something went wrong!!');
    }
    setLoading(false);
  };
  const editAddress = (address: any) => {
    const post = {
      customer_id: address.customer_id,
      address_id: address.address_id,
      firstname: address.firstname,
      lastname: address.lastname,
      address1: address.address_1,
      address2: address.address_2,
      address3: address.address_3,
      postcode: address.postcode,
      telephone: address.telephone,
    };
    setEdit(true);
    setIsVisible(true);
    setInitialValues(post);
  };
  const deleteAddress = (id: number) => {
    setLoading(true);
    setEdit(false);
    setIsVisible(false);
    dispatch(deleteCustomerAddress(`?addressId=${id}`))
      .then((res) => {
        if (res?.payload?.code == 200) {
          getCustomerAddress(userId);
          setMsg('Deleted');
        } else setError(res?.payload?.message || 'Something went wrong!!');
      })
      .catch((error) => {
        setError(error.message || 'Something went wrong!!');
      });
    setLoading(false);
  };
  const setType = (e: any, type: string) => {
    e.preventDefault();
    setSelected(type);
  };
  const setMsg = (val: string) => {
    setMessage(val);
    setTimeout(() => {
      setMessage('');
    }, 8000);
  };

  const checkPinCode = async (pincode: number, setFieldError: any) => {
    try {
      const response = await dispatch(checkPin({ pincode }));
      const row = (response as { payload?: { data?: { rows?: any } } })?.payload?.data?.rows;

      if (!row) {
        setPinExist(false);
        setPinCodeDetails({});
        setFieldError('postcode', 'Pincode does not exist');
        return;
      }

      setPinExist(true);
      setPinCodeDetails({
        city: row?.city || '',
        state: row?.state || '',
        pincode: row?.pincode || '',
      });
    } catch (error) {
      setPinCodeDetails({});
      console.error('Error checking pincode:', error);
    }
  };


  return (
    <section className="myaccount-right">
      <div className={style.orderSection}>
        <div className={style.cardheader}>
          <div className={style.leftside}>
            <h3>Address Book</h3>
            <p>Save Or Change Your Address</p>
          </div>
          <div className={style.rightside}>
            <button
              type="submit"
              className={style.updatebutton}
              onClick={handleToggle}
            >
              {isVisible ? ' - ' : ' + '}
              {edit ? ' Edit Address' : ' Add New Address'}
            </button>
          </div>
        </div>

        {message?.length > 0 && (
          <div className="alert-box">
            <p>Your Address Has Been Successfully {message}</p>
          </div>
        )}

        <div>
          {isVisible && (
            <div className={style.cardadd}>
              <h3>
                {edit ? 'Edit' : 'Add New'} Address
                <a>
                  <WsStaticImage
                    src="images/account/arrow.svg"
                    alt="Back Arrow"
                    width={16}
                    height={16}
                  />
                </a>
              </h3>
              <p
                id="message"
                className={`${style.cart_error} ${style.warning} `}
                style={{ display: 'block', color: 'red' }}
              >
                {error}
              </p>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
                enableReinitialize={true}
              >
                {({ errors, touched, handleChange, handleBlur, setFieldError }) => (
                  <Form className={style.form}>
                    <div className={style.formgroup}>
                      <label htmlFor="firstname">First Name</label>
                      <Field
                        type="text"
                        id="firstname"
                        name="firstname"
                        className={
                          errors.firstname && touched.firstname
                            ? style.texterror
                            : ''
                        }
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const stringValue = text.replace(/[^a-zA-Z]/g, '');
                          handleChange('firstname')(stringValue);
                        }}
                      />
                      {errors.firstname && touched.firstname && (
                        <p className={style['error-block']}>
                          {errors.firstname}
                        </p>
                      )}
                    </div>
                    <div className={style.formgroup}>
                      <label htmlFor="lastname">Last Name</label>
                      <Field
                        type="text"
                        id="lastname"
                        name="lastname"
                        className={
                          errors.lastname && touched.lastname
                            ? style.texterror
                            : ''
                        }
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const stringValue = text.replace(/[^a-zA-Z]/g, '');
                          handleChange('lastname')(stringValue);
                        }}
                      />
                      {errors.lastname && touched.lastname && (
                        <p className={style['error-block']}>
                          {errors.lastname}
                        </p>
                      )}
                    </div>
                    <div className={style.formgroup}>
                      <label htmlFor="postcode">Post Code</label>
                      <Field
                        name="postcode"
                        id="postcode"
                        type="text"
                        className={
                          errors.postcode && touched.postcode
                            ? style.texterror
                            : ''
                        }
                        maxLength={6}
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          handleChange('postcode')(numericValue);
                          if (numericValue.length < 6) {
                            setPinExist(false);
                            setPinCodeDetails({});
                          }
                          if (numericValue.length === 6) {
                            checkPinCode(numericValue, setFieldError);
                          }
                        }}
                        onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                          handleBlur(e);
                          const value = e.target.value;
                          if (value.length < 6) {
                            setPinExist(false);
                            setFieldError(
                              'postcode',
                              'Please provide a valid pincode'
                            );
                            return;
                          }
                          checkPinCode(+value, setFieldError);
                        }}
                      />
                      {errors.postcode && touched.postcode && (
                        <p className={style['error-block']}>
                          {errors.postcode}
                        </p>
                      )}
                      {isPinExist && pincodeDetails?.pincode && (
                        <p className="text-left text-sm text-gray-600 mt-1 font-pangramregular">
                          {capitalize(pincodeDetails.city)},{' '}
                          {capitalize(pincodeDetails.state)}
                        </p>
                      )}
                    </div>
                    <div className={style.formgroup}>
                      <label htmlFor="telephone">Mobile Number</label>
                      <Field
                        type="text"
                        id="telephone"
                        name="telephone"
                        key="telephone"
                        className={
                          errors.telephone && touched.telephone
                            ? style.texterror
                            : ''
                        }
                        maxLength={10}
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          numericValue.length < 11 &&
                            handleChange('telephone')(numericValue);
                        }}
                      />
                      {errors.telephone && touched.telephone && (
                        <p className={style['error-block']}>
                          {errors.telephone}
                        </p>
                      )}
                    </div>
                    <div className={style.formgroup}>
                      <label htmlFor="address1">House Number</label>
                      <Field
                        type="text"
                        id="address1"
                        name="address1"
                        className={
                          errors.address1 && touched.address1
                            ? style.texterror
                            : ''
                        }
                      />
                      {errors.address1 && touched.address1 && (
                        <p className={style['error-block']}>
                          {errors.address1}
                        </p>
                      )}
                    </div>
                    <div className={style.formgroup}>
                      <label htmlFor="address2">Society Name</label>
                      <Field
                        type="text"
                        id="address2"
                        name="address2"
                        className={
                          errors.address2 && touched.address2
                            ? style.texterror
                            : ''
                        }
                      />
                      {errors.address2 && touched.address2 && (
                        <p className={style['error-block']}>
                          {errors.address2}
                        </p>
                      )}
                    </div>
                    <div
                      className={`${style.formgroup} ${style.formgroupfull}`}
                    >
                      <label htmlFor="address3">Street Address</label>
                      <Field
                        type="text"
                        id="address3"
                        name="address3"
                        as="textarea"
                        maxLength={200}
                        className={
                          errors.address3 && touched.address3
                            ? style.texterror
                            : ''
                        }
                      />
                      {errors.address3 && touched.address3 && (
                        <p className={style['error-block']}>
                          {errors.address3}
                        </p>
                      )}
                    </div>
                    <div className={style.saveaddress}>
                      <h3>Save Address</h3>
                      <div className={style.addresscontrol}>
                        <div className={style.buttons}>
                          <button
                            className={`${style.btn} ${selected === 'home' ? style.selected : ''}`}
                            onClick={(e) => setType(e, 'home')}
                          >
                            <span className={style.icon}>
                              <WsStaticImage
                                src="/images/account/home.svg"
                                alt="Home Address"
                                width={16}
                                height={16}
                              />
                            </span>{' '}
                            Home
                          </button>
                          <button
                            className={`${style.btn} ${selected === 'work' ? style.selected : ''}`}
                            onClick={(e) => setType(e, 'work')}
                          >
                            <span className={style.icon}>
                              {' '}
                              <WsStaticImage
                                src="/images/account/Buildings.svg"
                                alt="Office Address"
                                width={16}
                                height={16}
                              />
                            </span>{' '}
                            Office
                          </button>
                          <button
                            className={`${style.btn} ${selected === 'others' ? style.selected : ''}`}
                            onClick={(e) => setType(e, 'others')}
                          >
                            Others
                          </button>
                        </div>

                        <div className={style.defaultAddress}>
                          <label className={style.checkboxContainer}>
                            <Field
                              type="checkbox"
                              checked={checked}
                              onChange={() => setChecked(!checked)}
                              className={style.checkboxInput}
                            />
                            <span className={style.customCheckbox}></span>
                            Mark as default address
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className={style.btngroup}>
                      <WsButton
                        type="submit"
                        disabled={loading}
                        className={style.updatebutton}
                      >
                        {edit ? 'UPDATE' : 'SAVE'}
                      </WsButton>
                      <button
                        className={style.cancelbutton}
                        onClick={handleToggle}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          )}
          {loading && (
            <div
              style={{
                display: 'flex',
                minHeight: '400px',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <WsStaticImage
                width={160}
                height={30}
                alt="Loading..."
                src={'/images/30.gif'}
                quality={75}
              // loading="lazy"
              />
            </div>
          )}

          {address.length > 0 ? (
            address?.map((ad: any, i) => (
              <AddressCard
                key={i}
                type={defaultId === ad.address_id ? 'default' : 'office'}
                address={ad}
                editAddress={(val: any) => editAddress(val)}
                deleteAddress={(val: any) => deleteAddress(val)}
              />
            ))
          ) : (
            <div className={style.noaddress}>
              <p>No address found</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AddressBook;
