import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import React, { useEffect, useState } from 'react';

interface Props {
  data: any;
  isMobile: boolean;
}

const SellOnWoodenStreet: React.FC<Props> = ({ data }) => {
  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const form = document.querySelector('.export-form') as HTMLFormElement;

    if (form) {
      // Populate initial state from the form inputs
      const initialData: { [key: string]: any } = {};
      const elements = form.elements as HTMLFormControlsCollection;

      Array.from(elements).forEach((element: any) => {
        if (element.name) {
          initialData[element.name] = element.value;
        }
      });
      setFormData(initialData);

      // Add event listeners
      const handleChange = (e: Event) => {
        const target = e.target as HTMLInputElement | HTMLSelectElement;
        setFormData((prevData) => ({
          ...prevData,
          [target.name]: target.value,
        }));
      };

      const handleSubmit = (e: Event) => {
        e.preventDefault();
        if (validate()) {
        }
      };

      form.addEventListener('change', handleChange);
      form.addEventListener('submit', handleSubmit);

      return () => {
        form.removeEventListener('change', handleChange);
        form.removeEventListener('submit', handleSubmit);
      };
    }
  }, [formData]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.type) newErrors.type = 'Company type is required.';
    if (!formData.c_name) newErrors.c_name = 'Company name is required.';
    if (!formData.c_address) newErrors.c_address = 'Address is required.';
    if (!formData.city) newErrors.city = 'City is required.';
    if (!formData.c_state) newErrors.c_state = 'State is required.';
    if (!/^\d{6}$/.test(formData.pincode))
      newErrors.pincode = 'Pincode must be 6 digits.';
    if (!/^[0-9A-Z]{15}$/.test(formData.c_gst))
      newErrors.c_gst = 'Invalid GST number.';
    if (!formData.name) newErrors.name = 'First name is required.';
    if (!formData.lname) newErrors.lname = 'Last name is required.';
    if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Invalid email.';
    if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = 'Mobile number must be 10 digits.';
    if (!formData.captcha) newErrors.captcha = 'Captcha is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <>
      <div className="locations-wrapper">
        <div className="locations-breadcrumb">
          {/* <BreadCrumb
                        data={{
                            breadcrumbs: slug?.includes('locations')
                            ? breadcrumbs
                            : data1,
                        }}
                        /> */}
        </div>
        <div className="common-details container-1200">
          {parseHtml(decodeHTMLEntities(data.description.description_new))}
        </div>
        {Object.keys(errors).map((key) => (
          <div key={key} style={{ color: 'red' }}>
            {errors[key]}
          </div>
        ))}
      </div>
    </>
  );
};

export default SellOnWoodenStreet;
