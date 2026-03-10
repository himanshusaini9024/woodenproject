import { AppDispatch } from '@/store';
import {
  addCustomerAddress,
  getCustomerAddressData,
  updateCustomerAddress,
} from '@/store/features/customerAddressSlice';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

export const useAddressHandling = (customer_id: string, setAddress: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [addressFormModal, setAddressFormModal] = useState<{
    open: boolean;
    initialValues: any;
  }>({
    open: false,
    initialValues: {},
  });

  const fetchAddresses = () => {
    dispatch(getCustomerAddressData({ customer_id })).then((response) => {
      if (response?.payload?.code == 200) {
        const res = response?.payload?.data?.[0];
        if (res?.myAddress) setAddress(res.myAddress);
      }
    });
  };

  useEffect(() => {
    if (addressFormModal.open) {
      fetchAddresses();
    }
  }, [addressFormModal.open]);

  const handleAddressSubmit = (formData: any) => {
    const addressData = {
      customer_id: customer_id,
      firstname: formData.firstName.substring(
        0,
        formData.firstName.indexOf(' ') > 0
          ? formData.firstName.indexOf(' ')
          : formData.firstName.length
      ),
      lastname:
        formData.firstName.indexOf(' ') > 0
          ? formData.firstName.substring(formData.firstName.indexOf(' ') + 1)
          : '',
      telephone: formData.telephone,
      postcode: formData.pincode,
      address_1: formData.society,
      address_2: formData.area,
      address_3: formData.landmark,
      address1: formData.society,
      address2: formData.area,
      address3: formData.landmark,
      city: formData.city,
      state: formData.state,
    };

    const action =
      Object.keys(addressFormModal.initialValues).length > 0
        ? updateCustomerAddress({
            data: addressData,
            id: `?addressId=${addressFormModal?.initialValues?.address_id}`,
          })
        : addCustomerAddress(addressData);

    dispatch(action).then((res) => {
      if (res?.payload?.code == 200) {
        fetchAddresses();
        setAddressFormModal({ open: false, initialValues: {} });
      }
    });
  };

  return {
    addressFormModal,
    setAddressFormModal,
    handleAddressSubmit,
    fetchAddresses,
  };
};
