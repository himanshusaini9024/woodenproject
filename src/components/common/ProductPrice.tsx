import formatCurrency from '@/utils/common';
import { cva, type VariantProps } from 'class-variance-authority';
const discountPriceVariants = cva('font-pangrammedium', {
  variants: {
    size: {
      sm: 'text-xs',
      default: 'text-base',
      md: 'text-xl',
      lg: 'text-2xl',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});
// const finalPriceVariants = cva('text-darkColor font-pangrammedium', {
//   variants: {
//     size: {
//       sm: 'text-sm',
//       default: 'text-xl',
//       md: 'text-2xl',
//       lg: 'text-3xl',
//     },
//   },
//   defaultVariants: {
//     size: 'default',
//   },
// });
const originalVariants = cva('text-darkColor font-pangrammedium', {
  variants: {
    size: {
      sm: 'text-sm',
      default: 'text-sm',
      md: 'text-base',
      lg: 'self-end text-lg',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});
interface ComboPriceProps extends VariantProps<typeof discountPriceVariants> {
  price: number;
  specialPrice: number;
  flatOff: number;
  iconSize?: number;
  className?: any;
}
export default function ProductPriceDetails({
  price,
  specialPrice,
  flatOff,
  size = 'default',
  
  className,
}: ComboPriceProps) {
  const effectivePrice = specialPrice;
  const priceFontClass = flatOff >0 ? 'text-font22 md:text-font21':'text-font23 md:text-font25';

  const discountPercent = (((price - effectivePrice) / price) * 100).toFixed(0);
  return (
    <div className={`${className} flex items-center justify-start gap-3 md:gap-2 blockmobile`}>
      {/* Discount */}
      {/* Final Price */}
      <span className={`${priceFontClass} offerprice font-pangrammedium text-secondarytext`}>
        {formatCurrency(effectivePrice)}
      </span>
      {/* Original Price */}
      {+discountPercent > 0 ?
        <span
          className={`line-through text-secondary700 mainprice font-pangramregular self-center !text-font15 ${originalVariants({ size })}`}
        >
          {formatCurrency(price)}
        </span>
        : ''}
      {+discountPercent > 0 ?
        <span
          className={`${discountPriceVariants({ size })} text-successColor inline-flex items-center justify-start text-font19 md:text-font18 percentoff`}
        >
          {discountPercent}% Off
        </span> : ''
      }
    </div>
  );
}