// import React, { useEffect, useState } from "react";

// type PriceRangeSliderProps = {
//   minOverall: number;
//   maxOverall: number;
//   selectedMin: number;
//   selectedMax: number;
//   onChange: (min: number, max: number) => void;
// };

// const DiscretePriceSlider: React.FC<PriceRangeSliderProps> = ({
//   minOverall,
//   maxOverall,
//   selectedMin,
//   selectedMax,
//   onChange,
// }) => {
//   const [minValue, setMinValue] = useState(selectedMin);
//   const [maxValue, setMaxValue] = useState(selectedMax);

//   // Sync props changes to local state
//   useEffect(() => {
//     setMinValue(selectedMin);
//     setMaxValue(selectedMax);
//   }, [selectedMin, selectedMax]);

//   // Handler for min slider change
//   const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const val = Math.min(Number(e.target.value), maxValue);
//     setMinValue(val);
//     onChange(val, maxValue);
//   };

//   // Handler for max slider change
//   const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const val = Math.max(Number(e.target.value), minValue);
//     setMaxValue(val);
//     onChange(minValue, val);
//   };

//   return (
//     <div className="w-full max-w-md mx-auto px-4 py-6">
//       <div className="flex justify-between mb-2 font-semibold text-gray-700">
//         <span>₹{minValue.toLocaleString()}</span>
//         <span>₹{maxValue.toLocaleString()}</span>
//       </div>

//       <div className="relative w-full h-10">
//         {/* Track */}
//         <div className="absolute top-4 left-0 right-0 h-1 bg-gray-300 rounded" />

//         {/* Selected range */}
//         <div
//           className="absolute top-4 h-1 bg-blue-600 rounded"
//           style={{
//             left: `${((minValue - minOverall) / (maxOverall - minOverall)) * 100}%`,
//             right: `${100 - ((maxValue - minOverall) / (maxOverall - minOverall)) * 100}%`,
//           }}
//         />

//         {/* Min thumb */}
//         <input
//           type="range"
//           min={minOverall}
//           max={maxOverall}
//           value={minValue}
//           onChange={handleMinChange}
//           className="absolute w-full h-10 bg-transparent appearance-none pointer-events-auto"
//           style={{ zIndex: 2 }}
//         />

//         {/* Max thumb */}
//         <input
//           type="range"
//           min={minOverall}
//           max={maxOverall}
//           value={maxValue}
//           onChange={handleMaxChange}
//           className="absolute w-full h-10 bg-transparent appearance-none pointer-events-auto"
//           style={{ zIndex: 3 }}
//         />
//       </div>

//       <style jsx>{`
//         input[type="range"] {
//           -webkit-appearance: none;
//         }
//         input[type="range"]:focus {
//           outline: none;
//         }
//         input[type="range"]::-webkit-slider-thumb {
//           -webkit-appearance: none;
//           appearance: none;
//           width: 20px;
//           height: 20px;
//           background: white;
//           border: 2px solid #3b82f6; /* blue-500 */
//           border-radius: 50%;
//           cursor: pointer;
//           margin-top: -8px; /* center thumb */
//           box-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
//           transition: background-color 0.3s ease;
//           position: relative;
//           z-index: 10;
//         }
//         input[type="range"]::-moz-range-thumb {
//           width: 20px;
//           height: 20px;
//           background: white;
//           border: 2px solid #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//           position: relative;
//           z-index: 10;
//         }
//         input[type="range"]::-webkit-slider-runnable-track {
//           height: 8px;
//           background: transparent;
//         }
//         input[type="range"]::-moz-range-track {
//           height: 8px;
//           background: transparent;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DiscretePriceSlider;


import formatCurrency from "@/utils/common";
import React, { useEffect, useState } from "react";

type PriceRangeSliderProps = {
  minOverall: number;
  maxOverall: number;
  selectedMin: number;
  selectedMax: number;
  onChange: (min: number, max: number) => void;
};

const DiscretePriceSlider: React.FC<PriceRangeSliderProps> = ({
  minOverall,
  maxOverall,
  selectedMin,
  selectedMax,
  onChange,
}) => {
  const [minValue, setMinValue] = useState(selectedMin);
  const [maxValue, setMaxValue] = useState(selectedMax);

  useEffect(() => {
    setMinValue(selectedMin);
    setMaxValue(selectedMax);
  }, [selectedMin, selectedMax]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // const val = Math.min(Number(e.target.value), maxValue - 1);
    const val = Math.min(Number(e.target.value), maxValue);

    setMinValue(val);
    onChange(val, maxValue);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // const val = Math.max(Number(e.target.value), minValue + 1);
    const val = Math.max(Number(e.target.value), minValue);

    setMaxValue(val);
    onChange(minValue, val);
  };

  // Calculate left and right position of the range highlight in %
  const rangeStart = ((minValue - minOverall) / (maxOverall - minOverall)) * 100;
  const rangeEnd = ((maxValue - minOverall) / (maxOverall - minOverall)) * 100;
  const safeRangeWidth = Math.max(0, Math.min(rangeEnd - rangeStart, 100));

  return (
    <li>
      <div className="w-full md:w-[96%] md:max-w-md md:mr-auto md:!pt-0 md:px-0 px-5 py-3 ">
        <div className="flex justify-between mb-2 md:mb-0 text-gray-700 font-pangramregular">
          <span>{formatCurrency(minValue)}</span>
          <span>{formatCurrency(maxValue)}</span>
        </div>

        {/* <div className="relative w-full h-10"> */}
        <div className="relative w-full h-10 overflow-hidden">

          {/* Track */}
          <div className="absolute top-4 left-0 right-0 h-1 bg-gray-300 rounded" />

          {/* Selected range highlight */}
          <div
            className="absolute top-4 h-1 bg-[#e37a24] rounded"
            style={{
              left: `${rangeStart}%`,
              width: `${safeRangeWidth}%`,
            }}
          />

          {/* Min range input */}
          <label htmlFor='MinValue'>
            <input
              type="range"
              id="MinValue"
              min={minOverall}
              max={maxOverall}
              value={minValue}
              onChange={handleMinChange}
              className="absolute top-0 left-0 w-full h-10 bg-transparent appearance-none pointer-events-none"
              style={{ zIndex: 2 }}
            // override pointer-events for the thumb in CSS below
            />
          </label>


          {/* Max range input */}
          <label htmlFor='MaxValue'>
            <input
              type="range"
              id="MaxValue"
              min={minOverall}
              max={maxOverall}
              value={maxValue}
              onChange={handleMaxChange}
              className="absolute top-0 left-0 w-full h-10 bg-transparent appearance-none pointer-events-none"
              style={{ zIndex: 3 }}
            />
          </label>

        </div>

        {/* Styles for inputs and thumbs */}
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
      </div>
    </li>
  );
};

export default DiscretePriceSlider;
