import { Field, Form, Formik } from 'formik';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import {
  addCustomerAddress,
  deleteCustomerAddress,
  getCustomerAddressData,
  updateCustomerAddress,
} from '@/store/features/customerAddressSlice';
import { phoneRegex, postRegex } from '@/utils/commonValidations';
import { useDispatch } from 'react-redux';
import style from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsConfirm = dynamic(() => import('@/components/common/WsConfirm'));

interface Props {
  handleshow?: () => void;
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
const AddressBookMobile: React.FC<Props> = ({ handleshow }) => {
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
  const [defaultId, setDefault] = useState(0);
  const [deleteId, setDeleteId] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const [viewAddress, setAddress] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [initialValues, setInitialValues] = useState(initialValue);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const router = useRouter();
  const handleConfirm = () => {
    setIsConfirmationOpen(false);
    deleteAddress(deleteId);
    router.replace(`/account?type=address`);
  };

  const handleConfirmCancel = () => {
    setIsConfirmationOpen(false);
  };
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
  const getCustomerAddress = (customer_id: number) => {
    setLoading(true);
    setChecked(false);
    return dispatch(getCustomerAddressData({ customer_id }))
      .then((res) => {
        setLoading(false);
        if (res?.payload?.code == 200) {
          res?.payload?.data[0]?.address_id &&
            setDefault(res?.payload?.data[0].address_id);
          res?.payload?.data[0]?.myAddress &&
            setAddress(res?.payload?.data[0].myAddress);
        } else {
          setLoading(false);
          setError(res?.payload?.data.message || 'Something went wrong!!');
        }
      })
      .catch((error) => {
        setLoading(false);
        setError(error.message || 'Something went wrong!!');
      });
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
      router.replace(`/account?type=address`);
    } catch (error) {
      console.error('Account edit error', error);
    }
  };
  const addAddress = async (post: any) => {
    try {
      setLoading(true);
      setLoading(true);
      const { ...remain } = post;

      if (checked) {
        remain.shouldBeDefaultAddress = true;
        post.defaultAddressId = true;
      }
      const res = await dispatch(addCustomerAddress(post));
      if (res?.payload?.code == 200) {
        setIsVisible(false);
        toast.success(res?.payload?.message);
        getCustomerAddress(userId);
      } else {
        setError(res?.payload?.message || 'Something went wrong!!');
      }
    } catch (error) {
      setError('Something went wrong!!');
    }
    setLoading(false);
  };
  const updateAddress = async (post: any) => {
    setLoading(true);
    const { address1, address2, address3, ...remain } = post;

    remain.address_1 = address1;
    remain.address_2 = address2;
    remain.address_3 = address3;
    if (checked) remain.defaultAddressId = post.address_id;
    try {
      const res = await dispatch(
        updateCustomerAddress({
          data: remain,
          id: `?addressId=${post.address_id}`,
        })
      );
      if (res?.payload?.code == 200) {
        setIsVisible(false);
        toast.success(res?.payload?.message);
        getCustomerAddress(userId);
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
  const deleteAddress = async (id: number) => {
    setEdit(false);
    setIsVisible(false);
    try {
      const res = await dispatch(deleteCustomerAddress(`?addressId=${id}`));
      if (res?.payload?.code == 200) {
        toast.success(res?.payload?.message);
        getCustomerAddress(userId);
      } else {
        setError(res?.payload?.message || 'Something went wrong!!');
      }
    } catch (error) {
      setError('Something went wrong!!');
    }
    setLoading(false);
  };
  const setType = (e: any, type: string) => {
    e.preventDefault();
    setSelected(type);
  };

  const openDelete = (id: any) => {
    setIsConfirmationOpen(true);
    setDeleteId(id);
  };

  return (
    <section className="myaccount-right">
      <div className={style.orderSection}>
        <div className={style.cardheader}>
          <div className={style.leftside}>
            <span className={style['menu-mobile-btn']}>
              <span onClick={handleshow}>
                <WsStaticImage
                  src="/images/account/back.svg"
                  alt="Back Arrow"
                  width={30}
                  height={30}
                />
              </span>
            </span>
            <h3>Address Book</h3>
            <p
              id="message"
              className={`${style.cart_error} ${style.warning} `}
              style={{ display: 'block', color: 'red' }}
            >
              {error}
            </p>
          </div>
        </div>

        {isVisible && (
          <div className={style.cardadd}>
            <div className={style.cardheader}>
              <div className={style.leftside}>
                <span
                  className={style['menu-mobile-btn']}
                  onClick={handleToggle}
                >
                  <WsStaticImage
                    src="/images/account/back.svg"
                    alt="Back Arrow"
                    width={30}
                    height={30}
                  />
                </span>
                <h3>Address Book</h3>
              </div>
            </div>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
              enableReinitialize={true}
            >
              {({ errors, touched, handleChange }) => (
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
                        const str = text.replace(/[^a-zA-Z]/g, '');
                        handleChange('firstname')(str);
                      }}
                    />
                    {errors.firstname && touched.firstname && (
                      <p className={style['error-block']}>{errors.firstname}</p>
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
                        const str = text.replace(/[^a-zA-Z]/g, '');
                        handleChange('lastname')(str);
                      }}
                    />
                    {errors.lastname && touched.lastname && (
                      <p className={style['error-block']}>{errors.lastname}</p>
                    )}
                  </div>
                  <div className={style.formgroup}>
                    <label htmlFor="postcode">Post Code</label>
                    <Field
                      name="postcode"
                      id="postcode"
                      type="number"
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
                      }}
                    />
                    {errors.postcode && touched.postcode && (
                      <p className={style['error-block']}>{errors.postcode}</p>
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
                        handleChange('telephone')(numericValue);
                      }}
                    />
                    {errors.telephone && touched.telephone && (
                      <p className={style['error-block']}>{errors.telephone}</p>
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
                      <p className={style['error-block']}>{errors.address1}</p>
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
                      <p className={style['error-block']}>{errors.address2}</p>
                    )}
                  </div>

                  <div className={`${style.formgroup} ${style.formgroupfull}`}>
                    <label htmlFor="address3">Street Address</label>
                    <Field
                      type="textarea"
                      id="address3"
                      name="address3"
                      className={
                        errors.address3 && touched.address3
                          ? style.texterror
                          : ''
                      }
                    />
                    {errors.address3 && touched.address3 && (
                      <p className={style['error-block']}>{errors.address3}</p>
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

        {loading ? (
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
        ) : (
          <div>
            {viewAddress?.map((ad: any, i) => (
              <div className={style.cardaddress} key={i}>
                {defaultId === ad.address_id && (
                  <div className={style.header}>
                    <span className={style.default}>Default</span>
                  </div>
                )}
                <span className={style.name}>
                  {ad.firstname + ' ' + ad.lastname}{' '}
                </span>
                <div className={style.address}>
                  {ad.address_1},{ad.address_2} ,{ad.address_3} - {ad.postcode}
                </div>
                <div className={style.mobile}>Phone: {ad.telephone}</div>
                <div className={style.actions}>
                  <button
                    className={style.editButton}
                    onClick={() => openDelete(ad.address_id)}
                  >
                    <i className={style.delete}></i> Remove
                  </button>
                  <button
                    className={style.deleteButton}
                    onClick={() => editAddress(ad)}
                  >
                    <i className={style.backarrow}></i> Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {false && (
          <div className="alert-box-black">
            <p>
              Your Address Has Been Successfully Deleted <span>Undo</span>
            </p>
          </div>
        )}

        <button
          type="submit"
          className={`${style.updatebutton} ${style.mobilebtn}`}
          onClick={handleToggle}
        >
          {isVisible ? ' - Add New Address' : ' + Add New Address'}
        </button>
      </div>
      <WsConfirm
        title={'Are you sure?'}
        isOpen={isConfirmationOpen}
        confirmText={'Remove'}
        message="You are about to delete this address?"
        onConfirm={handleConfirm}
        onCancel={handleConfirmCancel}
        className={'deleteConfirm'}
        onClose={() => setIsConfirmationOpen(false)}
        confirmIcon="/images/account/delete-confirm.svg"
      // cancelIcon="/path/to/cancel-icon.png"
      />
    </section>
  );
};

export default AddressBookMobile;
