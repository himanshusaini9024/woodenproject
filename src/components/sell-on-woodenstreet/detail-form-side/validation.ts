import { gstNumberRegex, email as testEmail } from '@/utils/commonValidations';
import * as yup from 'yup';

const PersonalDetails = yup.object().shape({
  firstname: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]+$/, 'Only letters allowed')
    .required('First name is required'),
  lastname: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]+$/, 'Only letters allowed')
    .required('Last name is required'),
  email: yup
    .string()
    .trim()
    .matches(testEmail, 'Invalid email format')
    .required('Email is required'),
  mobile: yup
    .string()
    .trim()
    .matches(/^[6-9]\d{9}$/, 'Mobile number must be a valid 10-digit number')
    .required('Mobile number is required'),

  captcha: yup.string().trim().required('Please enter the CAPTCHA'),
  gst: yup
    .string()
    .trim()
    .matches(gstNumberRegex, 'Invalid GST number')
    .nullable(),
});

const businessDetails = yup.object().shape({
  companytype: yup.string().trim().required('Company type is required'),
  company: yup.string().trim().required('Company name is required'),

  address: yup.string().trim().required('Address is required'),

  city: yup
    .string()
    .trim()
    .matches(/^[A-Za-z\s]+$/, 'City must contain only letters')
    .required('City is required'),

  state: yup
    .string()
    .trim()
    .matches(/^[A-Za-z\s]+$/, 'State must contain only letters')
    .required('State is required'),

  pincode: yup
    .string()
    .trim()
    .matches(/^[0-9]{6}$/, 'Pincode must be a 6-digit number')
    .required('Pincode is required'),

  gst: yup
    .string()
    .trim()
    .matches(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/,
      'Invalid GST number'
    )
    .nullable()
    .notRequired()
    .test('gst', 'Invalid GST number', function (value) {
      if (!value) return true;
      return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/.test(
        value
      );
    }),
  categories: yup
    .array()
    .min(1, 'Please select at least one category')
    .of(yup.string().required()),
});

export { businessDetails, PersonalDetails };
