import { useState, useEffect } from 'react';
import styles from './style.module.scss';

const PriceRange = () => {
  const [minValue, setMinValue] = useState(2500);
  const [maxValue, setMaxValue] = useState(7500);
  const [leftPosition, setLeftPosition] = useState(0);
  const [rightPosition, setRightPosition] = useState(100);

  const minAllowed = 0;
  const maxAllowed = 10000;

  useEffect(() => {
    // Calculate slider positions based on values
    const leftPos = ((minValue - minAllowed) / (maxAllowed - minAllowed)) * 100;
    const rightPos =
      ((maxValue - minAllowed) / (maxAllowed - minAllowed)) * 100;

    setLeftPosition(leftPos);
    setRightPosition(rightPos);
  }, [minValue, maxValue]);

  const handleMinChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxValue - 100);
    setMinValue(value);
  };

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minValue + 100);
    setMaxValue(value);
  };

  const handleReset = () => {
    setMinValue(2500);
    setMaxValue(7500);
  };

  const handleApply = () => {
    // Add your apply logic here
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles['price-input']}>
        <div className={styles['field']}>
          <input
            type="number"
            value={minValue}
            onChange={handleMinChange}
            min={minAllowed}
            max={maxAllowed}
            className={styles['input-min']}
          />{' '}
          -{' '}
          <input
            type="number"
            value={maxValue}
            onChange={handleMaxChange}
            min={minAllowed}
            max={maxAllowed}
            className={styles['input-max']}
            style={{ marginLeft: '3px' }}
          />
        </div>
      </div>

      <div className={styles['progress-slider']}>
        <div
          className={styles['progress']}
          style={{
            left: `${leftPosition}%`,
            width: `${rightPosition - leftPosition}%`,
          }}
        />
      </div>

      <div className={styles['range-input']}>
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={minValue}
          onChange={handleMinChange}
          className={styles['range-min']}
        />
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={maxValue}
          onChange={handleMaxChange}
          className={styles['range-max']}
        />
      </div>

      <div className={styles['range-btns']}>
        <button className={styles['btn apply-btn']} onClick={handleApply}>
          Apply
        </button>
        <button className={styles['btn']} onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default PriceRange;
