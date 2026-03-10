'use client';

import { useState, useEffect, type ChangeEvent } from 'react';
import styles from './price-range-slider.module.css';
import WsButton from '@/components/common/WsButton';
import { toast } from 'react-toastify';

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
    const value = Math.min(Number(e.target.value), maxValue - 100);
    setMinValue(value);
    // handleSelection('price', `[${minValue} TO ${maxValue}]`, 'price');
  };

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minValue + 100);
    setMaxValue(value);
    // handleSelection('price', `[${minValue} TO ${maxValue}]`, 'price');
  };


  const handleApply = () => {
    if (minValue === maxValue || (maxValue - minValue < 300)) {
      toast.error("No products available in this price range.");
      return;
    }
    handleSelection('sellingPrice', `[${minValue} TO ${maxValue}]`, 'sellingPrice');
  };
  const handleReset = () => {
    setMinValue(ogValue.min);
    setMaxValue(ogValue.max);
    handleSelection('sellingPrice', `[${ogValue.min} TO ${ogValue.max}]`, 'sellingPrice');
  };

  return (
    <div className={`${styles.rangeContainer} mb-2 pb-2 p-4`}>
      <div className="flex justify-between mb-2 font-semibold text-gray-700">
        <span className="font-pangramregular font-normal">₹{minValue.toLocaleString()}</span>
        <span className="font-pangramregular font-normal">₹{maxValue.toLocaleString()}</span>
      </div>
      <div className="relative  w-full h-10 overflow-hidden">
        {/* Track */}
        <div className="absolute top-4 left-0 right-0 h-1 bg-gray-300 rounded" />

        {/* Selected range highlight */}
        <div
          className="absolute top-4 h-1 bg-[#e37a24] rounded"
          style={{
            left: `${leftPosition}%`,
            width: `${rightPosition - leftPosition}%`,
          }}
        />

        {/* Min range input */}
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={minValue}
          onChange={handleMinChange}
          className="absolute top-0 left-0 w-full h-10 bg-transparent appearance-none pointer-events-none"
          style={{ zIndex: 2 }}
        // override pointer-events for the thumb in CSS below
        />

        {/* Max range input */}
        <input
          type="range"
          min={minAllowed}
          max={maxAllowed}
          value={maxValue}
          onChange={handleMaxChange}
          className="absolute top-0 left-0 w-full h-10 bg-transparent appearance-none pointer-events-none"
          style={{ zIndex: 3 }}
        />

      </div>
      <style jsx>{`
        input[type="range"] {
          pointer-events: none; 
        }
        input[type="range"]::-webkit-slider-thumb {
          pointer-events: auto; 
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background: white;
          border: 2px solid #e37a24;
          border-radius: 50%;
          cursor: pointer;
          margin-top: -8px; /* center thumb on track */
          box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
          transition: background-color 0.2s ease;
          position: relative;
          z-index: 10;
        }
        input[type="range"]::-moz-range-thumb {
          pointer-events: auto;
          width: 20px;
          height: 20px;
          background: white;
          border: 2px solid ;
          border-radius: 50%;
          cursor: pointer;
          position: relative;
          z-index: 10;
          box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
        }
        input[type="range"]::-webkit-slider-runnable-track {
          height: 8px;
          background: transparent;
        }
        input[type="range"]::-moz-range-track {
          height: 8px;
          background: transparent;
        }
      `}</style>
      <div className="flex justify-between mx-2 mb-2">
        <WsButton className='px-1 py-0.5 !text-sm' onClick={handleApply}>Apply</WsButton>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
