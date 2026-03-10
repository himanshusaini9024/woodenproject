import WsSelect from '@/components/common/WsSelect';
import { Field, useFormikContext } from 'formik';
import React, { useState } from 'react';
import styles from './style.module.scss';

interface Props {
  setFieldValue: (field: string, value: any) => void;
  errors: { [key: string]: any };
  touched: { [key: string]: any };
}

const options = [
  { value: 'individual', label: 'Individual' },
  { value: 'sole_proprietorship', label: 'Sole Proprietorship Concern' },
  {
    value: 'partnership',
    label: 'Partnership Firm – registered / unregistered',
  },
  { value: 'opc', label: 'One Person Company' },
  { value: 'private_company', label: 'Private Company' },
  { value: 'public_ltd', label: 'Public Limited Company – Unlisted & Listed' },
  { value: 'llp', label: 'Limited Liability Partnership' },
  { value: 'huf', label: 'Hindu Undivided Family (HUF)' },
  { value: 'foreign_company', label: 'Foreign Company' },
];

const category_options = [
  { value: 'decor', label: 'Decor' },
  { value: 'lamps_lights', label: 'Lamps & Lights' },
  { value: 'outdoor_furniture', label: 'Outdoor Furniture' },
  { value: 'kids_products', label: 'Kids Products' },
  { value: 'curtains', label: 'Curtains' },
  { value: 'cushions', label: 'Cushions' },
  { value: 'rugs_carpets', label: 'Rugs and Carpets' },
  { value: 'swings_jhulas', label: 'Wooden Swings/Jhulas' },
  { value: 'dining', label: 'Dining' },
  { value: 'bar', label: 'Bar' },
  { value: 'storage', label: 'Storage' },
  { value: 'mirrors', label: 'Mirrors' },
  { value: 'mattresses', label: 'Mattresses' },
  { value: 'other', label: 'Other' },
];

const BusinessDetailsForm: React.FC<Props> = ({
  setFieldValue,
  errors,
  touched,
}) => {
  const { setFieldTouched } = useFormikContext();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  return (
    <div className={styles['form-wrpr']}>
      <h3 className={styles['form-title']}>Business Details</h3>

      <div className={styles['input-group']}>
        <WsSelect
          options={options}
          onSelect={(i: any) => setFieldValue('companytype', i)}
          label={'Please select company type'}
          className={`${styles['form-control']} ${
            errors.companytype && touched.companytype
              ? styles['text-error']
              : ''
          }`}
        />
        {errors.companytype && touched.companytype && (
          <p className={styles.errorMsg}>Please select company type</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          id="company"
          name="company"
          placeholder="Company Name"
          className={`${styles['form-control']} ${
            errors.company && touched.company ? styles['text-error'] : ''
          }`}
        />
        {errors.company && touched.company && (
          <p className={styles.errorMsg}>{errors.company}</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          id="address"
          name="address"
          placeholder="Address"
          className={`${styles['form-control']} ${
            errors.address && touched.address ? styles['text-error'] : ''
          }`}
        />
        {errors.address && touched.address && (
          <p className={styles.errorMsg}>{errors.address}</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          id="city"
          name="city"
          placeholder="City"
          className={`${styles['form-control']} ${
            errors.city && touched.city ? styles['text-error'] : ''
          }`}
        />
        {errors.city && touched.city && (
          <p className={styles.errorMsg}>{errors.city}</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          id="state"
          name="state"
          placeholder="State"
          className={`${styles['form-control']} ${
            errors.state && touched.state ? styles['text-error'] : ''
          }`}
        />
        {errors.state && touched.state && (
          <p className={styles.errorMsg}>{errors.state}</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          type="text"
          id="pincode"
          name="pincode"
          placeholder="Pincode"
          maxLength={6}
          onChange={(e: any) => {
            const numericValue = e.target.value.replace(/[^0-9]/g, '');
            setFieldValue('pincode', numericValue);
          }}
          className={`${styles['form-control']} ${
            errors.pincode && touched.pincode ? styles['text-error'] : ''
          }`}
        />
        {errors.pincode && touched.pincode && (
          <p className={styles.errorMsg}>{errors.pincode}</p>
        )}
      </div>

      <div className={styles['input-group']}>
        <Field
          type="text"
          id="gst"
          name="gst"
          placeholder="GST#"
          className={`${styles['form-control']} ${
            errors.gst && touched.gst ? styles['text-error'] : ''
          }`}
        />
        {errors.gst && touched.gst && (
          <p className={styles.errorMsg}>{errors.gst}</p>
        )}
      </div>

      <div className={styles['input-group']} style={{ marginTop: '20px' }}>
        <WsSelect
          options={category_options}
          multiSelect={true}
          onSelect={(values: string[] | string) => {
            const selected = Array.isArray(values) ? values : [values];
            setFieldTouched('categories', true);
            setSelectedCategories(selected);
            setFieldValue('categories', selected);
          }}
          initialValue={selectedCategories}
          label={'Categories you Want to Sell In'}
          className={`${styles['form-control']} ${
            errors.categories && touched.categories ? styles['text-error'] : ''
          }`}
        />
        {errors.categories && touched.categories && (
          <p className={styles.errorMsg}>{errors.categories}</p>
        )}
      </div>
    </div>
  );
};

export default BusinessDetailsForm;
