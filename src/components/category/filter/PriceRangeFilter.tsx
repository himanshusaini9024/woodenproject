// import { getPriceRange, setPriceRange } from '@/store/features/filterSlice';
// import React from 'react';
// import styles from './style.module.scss';
// import { useDispatch, useSelector } from 'react-redux';

// type PriceRangeProps = {
//   handleFilterChange: any;
// };

// const PriceRangeFilter: React.FC<PriceRangeProps> = ({
//   handleFilterChange = () => {},
// }) => {
//   const dispatch = useDispatch();
//   const priceRange = useSelector(getPriceRange);
//   const handleMinMaxPriceRange = () => {
//     const ele1: any = document.getElementById('min-pricerange');
//     const ele2: any = document.getElementById('max-pricerange');
//     const minVal = ele1?.value || '';
//     const maxVal = ele2?.value || '';
//     if (minVal > 0 && maxVal > 0 && minVal < maxVal) {
//       const updateValue = `${minVal}-${maxVal}`;
//       handleFilterChange(
//         'pricerange',
//         'PRICE RANGE',
//         updateValue,
//         true,
//         'customPriceRange'
//       );
//     }
//   };

//   return (
//     <div className="price-range-field">
//       <div className={`${styles['field-cap']} field--not-empty min`}>
//         <label className="field__label">Min</label>
//         <input
//           type="number"
//           name="min-pricerange"
//           className="field__input"
//           placeholder="0"
//           id="min-pricerange"
//           onBlur={() => {
//             handleMinMaxPriceRange();
//           }}
//           value={priceRange?.minValue}
//           onChange={(e) => {
//             dispatch(
//               setPriceRange({ ...priceRange, minValue: Number(e.target.value) })
//             );
//             // handleMinMaxPriceRange();
//           }}
//         />
//       </div>
//       <div
//         className={`${styles['field-cap']} field--not-empty max ${priceRange?.minValue > 0 && priceRange?.maxValue < priceRange?.minValue ? 'active' : ''}`}
//       >
//         <label className="field__label">Max</label>
//         <input
//           type="Number"
//           name="max-pricerange"
//           className="field__input"
//           placeholder="0"
//           id="max-pricerange"
//           onBlur={() => {
//             handleMinMaxPriceRange();
//           }}
//           value={priceRange?.maxValue}
//           onChange={(e) => {
//             dispatch(
//               setPriceRange({ ...priceRange, maxValue: Number(e.target.value) })
//             );
//             // handleMinMaxPriceRange();
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default PriceRangeFilter;
import { getPriceRange, setPriceRange } from '@/store/features/filterSlice';
import React, { useState } from 'react';
import styles from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { debounce } from 'lodash';

type PriceRangeProps = {
  handleFilterChange: any;
};

const PriceRangeFilter: React.FC<PriceRangeProps> = ({
  handleFilterChange,
}) => {
  const dispatch = useDispatch();
  const priceRange = useSelector(getPriceRange);
  const [min, setMin] = useState<any>(0);
  const [max, setMax] = useState<any>(0);

  // Debounce state updates to avoid frequent Redux updates
  const debouncedSetPriceRange = debounce((range: any) => {
    dispatch(setPriceRange(range));
  }, 300);

  // Handles the min and max price range logic
  const handleMinMaxPriceRange = () => {
    const minVal = priceRange?.minValue;
    const maxVal = priceRange?.maxValue;

    if (minVal > 0 && maxVal > 0 && minVal < maxVal) {
      // const str = minVal > 0 ? minVal : 'Under';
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

  // Helper function to determine class names for Max field
  const getMaxFieldClassName = () => {
    return `${styles['field-cap']} field--not-empty max ${priceRange?.minValue > 0 && priceRange?.maxValue < priceRange?.minValue
      ? 'active'
      : ''
      }`;
  };

  return (
    <div className="price-range-field">
      <div className={`${styles['field-cap']} field--not-empty min`}>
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
      <div className={getMaxFieldClassName()}>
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

export default PriceRangeFilter;
