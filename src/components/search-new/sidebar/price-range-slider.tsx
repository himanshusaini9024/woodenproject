'use client';

import { useState, useEffect, type ChangeEvent } from 'react';
import styles from './price-range-slider.module.css';

interface PriceRangeProps {
  priceRange: { min: number; max: number };
  handleSelection: (key: string, value: string, type: string) => void;
}

export default function PriceRangeSlider({
  priceRange,
  handleSelection,
}: PriceRangeProps) {
  const [ogValue] = useState(priceRange);
  const [minValue, setMinValue] = useState(priceRange.min);
  const [maxValue, setMaxValue] = useState(priceRange.max);
  const [leftPosition, setLeftPosition] = useState(0);
  const [rightPosition, setRightPosition] = useState(100);

  const minAllowed = ogValue?.min;
  const maxAllowed = ogValue?.max;

  useEffect(() => {
    const leftPos = ((minValue - minAllowed) / (maxAllowed - minAllowed)) * 100;
    const rightPos =
      ((maxValue - minAllowed) / (maxAllowed - minAllowed)) * 100;
    setLeftPosition(leftPos);
    setRightPosition(rightPos);
  }, [minValue, maxValue, minAllowed, maxAllowed]);

  const handleMinChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxValue - 1);
    setMinValue(value);
  };

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minValue + 1);
    setMaxValue(value);
  };

  const handleReset = () => {
    setMinValue(ogValue.min);
    setMaxValue(ogValue.max);
  };

  const handleApply = () => {
    handleSelection('price', `${minValue} TO ${maxValue}`, 'price');
  };

  return (
    <div className={`${styles.rangeContainer} p-6 rounded-lg shadow-md`}>
      <div className={styles.sliderContainer}>
        <div
          className={styles.sliderTrack}
          style={{
            left: `${leftPosition}%`,
            width: `${rightPosition - leftPosition}%`,
          }}
        />
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={minValue}
          onChange={handleMinChange}
          className={`${styles.thumb} ${styles.thumbLeft}`}
        />
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={maxValue}
          onChange={handleMaxChange}
          className={`${styles.thumb} ${styles.thumbRight}`}
        />
      </div>
      <div className="flex items-center gap-2 mb-2">
        <input
          type="number"
          value={minValue}
          onChange={handleMinChange}
          min={minAllowed}
          max={maxAllowed}
          className={styles.numberInput}
        />
        <span className="text-lg text-gray-600">-</span>
        <input
          type="number"
          value={maxValue}
          onChange={handleMaxChange}
          min={minAllowed}
          max={maxAllowed}
          className={styles.numberInput}
        />
      </div>

      <div className={styles.minmaxrange}>
        <span className="text-gray-600">Min</span>
        <span className="text-gray-600">Max</span>
      </div>

      <div className={styles.btnsGroup}>
        <button className={styles.applybtn} onClick={handleApply}>
          Apply
        </button>
        <button className={styles.resetbtn} onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
