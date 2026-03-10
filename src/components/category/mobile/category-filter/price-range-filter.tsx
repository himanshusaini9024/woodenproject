import { getPriceRange, setPriceRange } from '@/store/features/filterSlice';
import { debounce } from 'lodash';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

type PriceRangeProps = {
  handleFilterChange: any;
};

const PriceRangeFilterMobile: React.FC<PriceRangeProps> = ({
  handleFilterChange,
}) => {
  const dispatch = useDispatch();
  const priceRange = useSelector(getPriceRange);
  const [min, setMin] = useState<any>(0);
  const [max, setMax] = useState<any>(0);
  const debouncedSetPriceRange = debounce((range: any) => {
    dispatch(setPriceRange(range));
  }, 300);

  const handleMinMaxPriceRange = () => {
    const ele1: any = document.getElementById('min-pricerange');
    const ele2: any = document.getElementById('max-pricerange');
    const minVal = ele1?.value || '';
    const maxVal = ele2?.value || '';
    if (minVal > 0 && maxVal > 0 && minVal < maxVal) {
      const updateValue = `${minVal}-${maxVal}`;
      handleFilterChange(
        'pricerange',
        'PRICE RANGE',
        updateValue,
        true,
        'customPriceRange'
      );
    }
  };

  return (
    <div className="price-range-field price-range-field-mobile">
      <div className="field--not-empty min">
        <label className="field__label">Min</label>
        <input
          type="number"
          name="min-pricerange"
          className="field__input"
          placeholder="0"
          id="min-pricerange"
          onBlur={handleMinMaxPriceRange}
          value={min}
          onChange={(e) => {
            const val = e.target.value.trim();
            setMin(val !== '' ? Number(val) : val);
            val !== '' &&
              debouncedSetPriceRange({
                ...priceRange,
                minValue: Number(val),
              });
          }}
        />
      </div>
      <div
        className={`field--not-empty max ${priceRange?.minValue > 0 && priceRange?.maxValue < priceRange?.minValue ? 'active' : ''}`}
      >
        <label className="field__label">Max</label>
        <input
          type="number"
          name="max-pricerange"
          className="field__input"
          placeholder="0"
          id="max-pricerange"
          onBlur={handleMinMaxPriceRange}
          value={max}
          onChange={(e) => {
            const val = e.target.value.trim();
            setMax(val !== '' ? Number(val) : val);
            val !== '' &&
              debouncedSetPriceRange({
                ...priceRange,
                maxValue: Number(val),
              });
          }}
        />
      </div>
    </div>
  );
};

export default PriceRangeFilterMobile;
