
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import React from 'react';

// type PriceOption = {
//   filter_id: string;
//   filter_group_id: string;
//   name: string;
//   value: string;
//   min: string;
//   max: number;
// };

// type PriceRangeDropdownProps = {
//   options: PriceOption[];
//   selectedMin: string;
//   selectedMax: string;
//   onChangeMin: (value: string) => void;
//   onChangeMax: (value: string) => void;
// };

// const PriceRangeDropdown: React.FC<PriceRangeDropdownProps> = ({
//   options,
//   selectedMin,
//   selectedMax,
//   onChangeMin,
//   onChangeMax,
// }) => {
//   return (
//     <div className="flex items-center gap-3 md:pb-5 px-3 md:px-0">
//       {/* Min Price Dropdown */}
//       <Select
//         value={selectedMin}
//         onValueChange={(value) => {
//           onChangeMin(value);
//         }}

//       >
//         <SelectTrigger className="w-36">
//           <SelectValue placeholder="Min Price" />
//         </SelectTrigger>
//         <SelectContent>
//           {options.map((option) => (
//             <SelectItem
//               key={option.filter_id + '-min'}
//               value={option.min.toString()}
//             >
//               ₹ {option.min}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>

//       <span>-</span>

//       {/* Max Price Dropdown */}
//       <Select
//         value={selectedMax}
//         onValueChange={(value) => {
//           onChangeMax(value);
//         }}
//       >
//         <SelectTrigger className="w-36">
//           <SelectValue placeholder="Max Price" />
//         </SelectTrigger>
//         <SelectContent>
//           {options.map((option) => (
//             <SelectItem
//               key={option.filter_id + '-max'}
//               value={option.max.toString()}
//             >
//               ₹ {option.max}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//     </div>
//   );
// };

// export default PriceRangeDropdown;



import React from 'react';

type PriceOption = {
  filter_id: string;
  filter_group_id: string;
  name: string;
  value: string;
  min: string;
  max: number;
};

type PriceRangeDropdownProps = {
  options: PriceOption[];
  selectedMin: string;
  selectedMax: string;
  onChangeMin: (value: string) => void;
  onChangeMax: (value: string) => void;
};

const PriceRangeDropdown: React.FC<PriceRangeDropdownProps> = ({
  options,
  selectedMin,
  selectedMax,
  onChangeMin,
  onChangeMax,
}) => {
  const fallbackMax = options.length > 0 ? String(options[options.length - 1].max) : '';
  const selectedMinNumber = parseInt(selectedMin, 10);

  return (
    <div className="flex justify-between items-center gap-4 !pb-3 md:gap-6 p-4 md:p-0 w-[90%]">
      {/* Min Price Dropdown */}
      <div className="w-28 md:w-36">
        <label className="block text-xs font-medium text-gray-400 mb-2 font-pangramregular">Min Price</label>
        <select
          value={selectedMin}
          onChange={(e) => onChangeMin(e.target.value)}
          className="block w-full border border-gray-300 rounded-md shadow-sm focus:ring-primary300 focus:border-primary300 text-secondary600 p-2 text-font12 font-pangramregular"
        >
          <option value="" disabled>Select Min Price</option>
          {options.map((option) => (
            <option key={option.filter_id + '-min'} value={option.min}>
              ₹ {option.min}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price Dropdown */}
      <div className="w-28 md:w-36">
        <label className="block text-xs font-medium text-gray-400 mb-2 font-pangramregular">Max Price</label>
        <select
          value={selectedMax || fallbackMax}

          onChange={(e) => onChangeMax(e.target.value)}
          className="block w-full border border-gray-300 rounded-md shadow-sm focus:ring-primary300 focus:border-primary300 text-secondary600 p-2 text-font12 font-pangramregular"
        >
          <option value="" disabled>Select Max Price</option>
          {options.filter((option) => selectedMin === "" || parseInt(option.max.toString()) >= parseInt(selectedMin, 10))
            .map((option) => (
              <option
                key={option.filter_id + '-max'}
                value={option.max}
                disabled={selectedMin !== "" && parseInt(option.max.toString()) < selectedMinNumber}
              >
                ₹ {option.max}
              </option>
            ))}
        </select>
      </div>
    </div>
  );
};

export default PriceRangeDropdown;
