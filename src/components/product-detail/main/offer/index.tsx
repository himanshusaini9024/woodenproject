import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useRequestedSettings } from '@/hooks/useRequestedSettings';
import formatCurrency from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import { useState } from 'react';

interface OfferProps {
  product: any;
}

const Offers: React.FC<OfferProps> = ({ product }) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const { couponCode } = useRequestedSettings();
  const renderContent = () => (
    <div className="space-y-4">
      <ul className="space-y-2 font-pangramregular text-sm text-secondarytext tracking-wide">
        <li className="flex justify-between items-center mb-1">
          <span className="text-left">
            <p className="leading-4 text-font14">Maximum Retail Price</p>
            <small className="text-font12 text-secondary600">(incl. of all taxes)</small>
          </span>
          <span>{formatCurrency(product.price)}</span>
        </li>
        <li className="flex justify-between items-center !mb-1">
          <span className="text-left">
            <p className="leading-4 text-font14">Coupon Discount</p>
            {couponCode && (
              <small className="text-orange-500 text-xs ml-auto">
                Using Coupon '({couponCode})'
              </small>
            )}
          </span>
          <span className="text-successColor">
            -{formatCurrency(product.price - product.special_price)}
          </span>
        </li>
        {product.flat_off > 0 && (
          <li className="flex justify-between items-center">
            <p>Today's Deal</p>
            <span className="text-successColor">
              -{formatCurrency(product.flat_off)}
            </span>
          </li>
        )}
      </ul>

      <div className="flex justify-between items-center text-base font-pangrammedium text-secondarytext border-y border-gray-200 py-2">
        <p>Offer Price</p>
        <span>{formatCurrency(product.special_price - product.flat_off)}</span>
      </div>

      <p className="text-center text-successColor font-pangramregular md:pb-2">
        Overall you save{' '}
        {formatCurrency(
          product.price - (product.special_price - product.flat_off)
        )}{' '}
        on this product
      </p>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <Sheet open={tooltipOpen} onOpenChange={setTooltipOpen}>
          <SheetTrigger className="w-5 h-5 border border-secondary500 text-secondarytext inline-flex items-center justify-center text-[0.75rem] leading-[18px] rounded-full lowercase align-text-bottom cursor-pointer hover:bg-orange-500 hover:text-white hover:border-primaryBg">
            i
          </SheetTrigger>
          <SheetContent side="bottom" className="p-0">
            <SheetHeader className="px-4 py-2 shadow-md">
              <SheetTitle className="flex items-start gap-2 bg-white rounded text-left text-lg font-pangrammedium font-medium text-secondarytext">
                Price Details
              </SheetTitle>
            </SheetHeader>
            <SheetDescription className="p-4">
              {renderContent()}
            </SheetDescription>
          </SheetContent>
        </Sheet>
      ) : (
        <div
          className="relative inline-block"
          onMouseEnter={() => setTooltipOpen(true)}
          onMouseLeave={() => setTooltipOpen(false)}
        >
          <button className="w-5 h-5 ml-2 border border-secondary500 text-secondarytext inline-flex items-center justify-center text-[0.75rem] leading-[18px] rounded-full lowercase align-text-bottom cursor-pointer hover:bg-orange-500 hover:text-white hover:border-primaryBg">
            i
          </button>

          {tooltipOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 p-4 rounded shadow-lg z-20 min-w-[350px]">
              {renderContent()}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Offers;
