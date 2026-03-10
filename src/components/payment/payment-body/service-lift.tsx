// components/checkout/ServiceLiftOptions.tsx

import WsTooltip from '@/components/common/WsTooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getLiftOptions } from '@/utils/common';
import { Field } from 'formik';
import React from 'react';
import styles from './style.module.scss';

interface Props {
  values: any;
  handleChange: (field: string) => (e: any) => void;
  getPriceDetails: (floor: number | string, lift: string) => void;
}

const ServiceLiftOptions: React.FC<Props> = ({
  values,
  handleChange,
  getPriceDetails,
}) => {
  const handleSelect = (selectedValues: string | string[]) => {
    handleChange('floor')(selectedValues);
    const floorValue = Array.isArray(selectedValues)
      ? selectedValues[0]
      : selectedValues;
    getPriceDetails(floorValue, values.serviceLiftAvailable);
  };

  return (
    <div
      className={`${styles['ship-service']} pb-3 px-4 md:mb-4 bg-white mb-3 shadow`}
    >
      <div className={styles['address-optionbx']}>
        <div className="wdRow">
          <div className="wdCol-lg-6 wdCol-md-6">
            <div className={styles['service-lift-div']}>
              <p className={`${styles['service-label']} mb-2`}>
                <WsTooltip
                  position="top"
                  tooltipClassName={styles['service-tooltip']}
                  content={
                    <p>
                      <strong>Note:</strong> If the service lift is unavailable
                      or the product doesn’t fit, extra charges apply per floor
                      at delivery.
                    </p>
                  }
                >
                  Service Lift <i className={styles['i-tool']}>i</i>
                </WsTooltip>
              </p>
              {/* Available */}
              <div className={styles['form_right']}>
                <label className="filter-label-radio radio-md">
                  <Field
                    type="radio"
                    className="PriceRange"
                    name="serviceLiftAvailable"
                    value="available"
                    onChange={(e: any) => {
                      handleChange('serviceLiftAvailable')(e);
                      getPriceDetails(0, e.target.value);
                    }}
                  />
                  <span className="checkmarkbtn">Available</span>
                </label>
              </div>
              {/* Unavailable */}
              <div className={styles['form_right']}>
                <label className="filter-label-radio radio-md radio-disabled">
                  <Field
                    type="radio"
                    className="PriceRange"
                    name="serviceLiftAvailable"
                    value="not-available"
                    onChange={(e: any) => {
                      handleChange('serviceLiftAvailable')(e);
                      handleChange('floor')({ target: { value: '1' } });
                      getPriceDetails(1, e.target.value);
                    }}
                  />
                  <span className="checkmarkbtn">Unavailable</span>
                </label>
              </div>
            </div>

            <div
              className={`${styles['select-floor']} ${
                values.serviceLiftAvailable === 'available'
                  ? styles['form-d-none']
                  : styles['form-d-block']
              }`}
            >
              <div className="select-box">
                <Select
                  value={values.floor?.toString() || '1'}
                  onValueChange={(value) => {
                    handleSelect(value);
                    getPriceDetails(value, values.serviceLiftAvailable);
                  }}
                >
                  <SelectTrigger className="w-full rounded-none h-10">
                    <SelectValue placeholder="Select Floor" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {getLiftOptions().map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value.toString()}
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceLiftOptions;
