import React from 'react';
import { starSvg } from './CommonSvg';
import { useMediaQuery } from '@react-hook/media-query';
import formatCurrency from '@/utils/common';
import Ratings from './common/Ratings';

interface BadgeProps {
  label: string;
  variant?: string;
}

export const Badge = ({ label, variant = 'bg-primaryBg' }: BadgeProps) => {
  return (
    <label
      className={`absolute left-0 top-0 ${variant} text-white px-2 py-1 font-pangramregular text-font11 md:text-font14 rounded-tl-[2px] md:rounded-tl-[4px]`}
    >
      {label}
    </label>
  );
};

interface TodayDealProps {
  label: string;
  variant?: 'bg-todaydealBg';
}

export const TodayDeal = ({
  label,
  variant = 'bg-todaydealBg',
}: TodayDealProps) => {
  return (
    <label
      className={`text-white text-font11 md:text-font13 ${variant} px-2 py-1 rounded-radius2 inline-block mb-2`}
    >
      {label}
    </label>
  );
};

interface ReviewRatingBadgeProps {
  rating: number;
  star: number;
}

export const ReviewRatingBadge = ({ rating, star }: ReviewRatingBadgeProps) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (rating <= 0 || star <= 0) return null;
  return (
    <ul className="flex items-center gap-1">
      <li className="flex">
        {/* {!isMobile ? (
          <Rating
            className="flex"
            initialValue={star}
            allowFraction={true}
            readonly
            size={16}
            fillColor={'#E27A34'}
            SVGstorkeWidth={1}
            SVGstrokeColor={'#E27A34'}
            emptyColor={'#FFFFFF'}
          />
        ) : (
          <p className="flex items-center rounded-full bg-lightgrayColor px-1 py-1 text-font12 text-secondarytext">
            {star} {starSvg}
          </p>
        )} */}
        {!isMobile ? (
          <Ratings star={star} rating={rating} />
        ) : (
          <p className="flex items-center rounded-full bg-lightgrayColor px-1 py-1 text-font12 text-secondarytext">
            {star} {starSvg}
          </p>
        )}
      </li>
      <li className="md:hidden">
        <span className="flex text-secondary700 font-pangramregular text-font12 md:text-font13 tracking-wide">
          {isMobile ? rating : `(${rating})`}
        </span>
      </li>
    </ul>
  );
};

interface DealBadgeProps {
  price: number;
  className?: string;
}

export const DealBadge = ({ price, className = '' }: DealBadgeProps) => {
  return (
    <>
      <div
        className={`inline-block px-2 py-1 md:p-2 mt-2 rounded-sm md:rounded-[8px] mb-0  w-full font-pangramregular bg-[#FAF1EF] ${className}`}
      >
        <span className="text-primaryBg font-pangrammedium text-font14 md:text-font17 tracking-wide">
          <b className="text-font13 md:text-font15 font-pangrammedium">
            Deal Price
          </b>{' '}
          {formatCurrency(price)}
          {price > 20000 &&
            Number(process.env.NEXT_PUBLIC_BRAND_DISCOUNT) > 0 && (
              <small className="text-secondary500 text-font12">
                {' '}
                with coupon
              </small>
            )}
        </span>
      </div>
    </>
  );
};
