import React from 'react';
import styles from './style.module.scss';

interface SimilarProductImagesProps {
  imageArray?: string[];
  maxVisibleImages?: number; // Optional prop to limit the number of visible images
  onClick: () => void; // Define the type of onClick event handler
}

const SimilarProducts: React.FC<SimilarProductImagesProps> = ({
  imageArray = [],
  onClick,
}) => {
  if (imageArray.length <= 0) {
    return null;
  }

  const optionsText =
    imageArray.length > 1
      ? imageArray.length > 5 ? '5+ Options' : `${imageArray.length}+ Options`
      : `${imageArray.length} Options`;
  return (
    <p
      className={`${styles['color-list']} flex items-center gap-1 border-solid border-secondary300 border rounded-full p-1 cursor-pointer hover:bg-lightgrayColor hover:border-secondary400 transition-all`}
      onClick={onClick}
    >
      <span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_16137_12788" maskUnits="userSpaceOnUse" x="0" y="0" width="12" height="12">
            <path d="M0 0H12V12H0V0Z" fill="white" />
          </mask>
          <g mask="url(#mask0_16137_12788)">
            <path d="M7.85498 11.7075C9.0593 11.3147 10.1088 10.5516 10.8538 9.52704L6 6.00047L7.85498 11.7075Z" fill="#7CA5FC" />
            <path d="M10.8538 9.52686C11.6003 8.50271 12.0016 7.26762 11.9996 6.00028L6 6.00028L10.8538 9.52686Z" fill="#AC9DEE" />
            <path d="M1.14551 9.52704C1.89083 10.5518 2.94085 11.315 4.14568 11.7075L5.99997 6.00047L1.14551 9.52704Z" fill="url(#paint0_linear_16137_12788)" />
            <path d="M4.14551 11.7074C4.74463 11.9018 5.37063 12.0005 6.00049 12C6.64729 12 7.27028 11.8971 7.85478 11.7074L5.99979 6.00035L4.14551 11.7074Z" fill="#DBD349" />
            <path d="M11.9997 6C12.0015 4.73267 11.6002 3.4976 10.8538 2.47343L6 6L12.0004 6L11.9997 6Z" fill="#E76DB5" />
            <path d="M5.99993 6.00028L0.000982644 6.00028C-0.000848008 7.2676 0.40046 8.50266 1.14687 9.52686L5.99993 6.00028Z" fill="#99CC74" />
            <path d="M4.14498 0.292248C2.94029 0.685064 1.8905 1.44846 1.14551 2.47343L5.99927 6L4.14498 0.292248Z" fill="#FFC30C" />
            <path d="M1.1459 2.47343C0.39944 3.4976 -0.00187271 4.73267 6.56983e-06 6L5.99966 6L1.1459 2.47343Z" fill="#35BEF7" />
            <path d="M10.8538 2.47343C10.1087 1.44849 9.05896 0.685107 7.85428 0.292248L6 6L10.8538 2.47343Z" fill="#F5576C" />
            <path d="M7.8545 0.292248C7.25539 0.0978249 6.62938 -0.000920881 5.99952 -0.000350556C5.35202 -0.000350528 4.72903 0.103249 4.14453 0.292248L5.99952 6L7.8545 0.292248Z" fill="#F6921E" />
          </g>
          <defs>
            <linearGradient id="paint0_linear_16137_12788" x1="2.50004" y1="10.9002" x2="6.00001" y2="6.00024" gradientUnits="userSpaceOnUse">
              <stop stopColor="#53C2BE" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="text-secondary700 text-font11 md:text-xs font-pangramregular tracking-wide">
        {optionsText}
      </span>
    </p>
  );
};

export default SimilarProducts;
