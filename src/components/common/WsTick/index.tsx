import React from 'react';

export default function WsTick({ onChange, id, value, checked }) {
  return (
    <div className="absolute left-0 top-0 z-[1]">
      <label className="opacity-0"></label>
      <input
        type="checkbox"
        className="peer absolute left-2 top-2 w-6 h-6 z-[1] cursor-pointer opacity-0"
        value={value}
        id={id}
        name="combo_checkbox"
        onChange={onChange}
        checked={checked}
      />
      <span className="absolute left-2 top-2 w-6 h-6 rounded bg-secondary300 flex items-center justify-center peer-checked:bg-primaryBg">
        <svg
          width="14"
          height="14"
          viewBox="0 0 10 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.70155 0.382232C7.85703 0.18143 8.08389 0.0482413 8.335 0.0103344C8.58611 -0.0275725 8.84218 0.0327162 9.05 0.178677C9.15192 0.248625 9.23853 0.33858 9.30458 0.443068C9.37063 0.547556 9.41472 0.66439 9.43418 0.78646C9.45364 0.908531 9.44805 1.03328 9.41776 1.15313C9.38748 1.27297 9.33312 1.3854 9.258 1.48357L4.49444 7.2009C4.41852 7.30123 4.32216 7.3843 4.21174 7.44461C4.10132 7.50493 3.97935 7.54111 3.8539 7.55077C3.72845 7.56044 3.60238 7.54336 3.48403 7.50066C3.36567 7.45797 3.25773 7.39064 3.16733 7.30312L0.837555 5.04712C0.748182 4.96218 0.677019 4.85994 0.628391 4.74663C0.579764 4.63333 0.554688 4.51131 0.554688 4.38801C0.554687 4.26471 0.579764 4.14269 0.628391 4.02939C0.677019 3.91608 0.748182 3.81384 0.837555 3.7289C1.02151 3.55375 1.26578 3.45605 1.51978 3.45605C1.77378 3.45605 2.01805 3.55375 2.202 3.7289L3.66689 5.14312L7.70155 0.382232Z"
            fill="white"
          />
        </svg>
      </span>
    </div>
  );
}
