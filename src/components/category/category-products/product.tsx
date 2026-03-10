import { Badge, ReviewRatingBadge, TodayDeal } from '@/components/Badge';
import WishlistIcon from '@/components/common/WishlistIcon';
import { ShipsInSvg } from '@/components/CommonSvg';
import CustomLink from '@/components/CustomLink';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import { openModal } from '@/store/modal/similarProductsModalSlice';
import formatCurrency from '@/utils/common';
import { useRouter } from 'next/router';
import { memo } from 'react';
import { useDispatch } from 'react-redux';
import ProductImageHover from './ProductImageHover';
import SimilarProducts from './similar-products';
import styles from './style.module.scss';

interface ProductsProps {
  product: any;
  target?: string;
  isEvery5th?: boolean;
  index?: number;
}

const Product: React.FC<ProductsProps> = ({
  product,
  target,
  isEvery5th,
  index,
}) => {
  const dispatch = useDispatch();
  const enhancedProduct = useEnhancedProduct(product);
  const router = useRouter();
  const similarIcon = enhancedProduct?.smilar_product_id || null;
  return (
    <div
      className={`categ-card-grid w-full bg-white p-[5px] md:!p-[6px]  !md:p-2 !pb-2 rounded-radius4 transition-all  group`}
      data-productid={enhancedProduct?.product_id}
    >
      <div
        onClick={() => {
          if (target === '_blank') {
            window.open(enhancedProduct?.url, '_blank');
          } else {
            router.push(enhancedProduct?.url);
          }
        }}
        className={`${styles['product-image-container']} relative block cursor-pointer`}
      >
        <ProductImageHover product={enhancedProduct} index={index} />
        <WishlistIcon
          productId={enhancedProduct?.product_id}
          className="top-2 right-2"
          iconSize={20}
          product={product}
        />

        {enhancedProduct?.badge && (
          <Badge
            label={enhancedProduct?.badge?.label}
            variant={enhancedProduct?.badge?.variant}
          />
        )}
      </div>
      <div>
        <CustomLink
          href={enhancedProduct?.url}
          target={target}
          className="text-secondary font-pangramregular mb-1 block"
        >
          {enhancedProduct?.h3_tag ? (
            <h3
              className={`text-secondarytext  font-pangramregular mt-1 tracking-wide  md:min-h-9 group-hover:text-primaryBglight transition-all ${isEvery5th ? '!text-font12 !md:text-font14' : 'text-font12 md:text-font14 line-clamp-2 min-h-8'}`}
            >
              {enhancedProduct?.name}
            </h3>
          ) : (
            <p
              className={`text-secondarytext font-pangramregular mt-1 tracking-wide line-clamp-2 min-h-8 md:min-h-9 group-hover:text-primaryBglight transition-all 
     text-font12 md:text-font14`}
            >
              {enhancedProduct?.name}
            </p>
          )}
        </CustomLink>
        <p className="text-secondary500 text-font11 md:text-font12 font-pangramregular mattressize">
          {enhancedProduct?.subTitle}
        </p>

        <span
          className="text-secondary600 cursor-pointer tracking-wide text-font12 md:text-font13 pt-1 font-pangramregular brandlink"
          onClick={() => {
            if (target === '_blank') {
              window.open(enhancedProduct?.brandUrl, '_blank');
            } else {
              router.push(enhancedProduct?.brandUrl);
            }
          }}
        >
          {enhancedProduct?.brand}
        </span>

        <div className="flex flex-col-reverse md:flex-col">
          <div
            className={` ${styles['star-div']} flex items-center mt-2 pb-2  border-0 md:border-b border-commonBorder md:mb-3 md:pb-3 ${isEvery5th ? `justify-start ${styles['no-mobile-star-size']} gap-5 ` : 'justify-between'}`}
          >
            {(enhancedProduct?.rating || similarIcon) && (
              <>
                {enhancedProduct?.rating ? (
                  <ReviewRatingBadge
                    rating={enhancedProduct?.rating}
                    star={enhancedProduct?.star}
                  />
                ) : (
                  <ul className="flex items-center gap-1" />
                )}
                <SimilarProducts
                  imageArray={similarIcon?.split(',')}
                  onClick={() => dispatch(openModal(similarIcon))}
                />
              </>
            )}
            {isEvery5th && enhancedProduct?.shippingLabel && (
              <span className="text-secondary600 text-font12 md:text-font14 font-pangramregular tracking-wide flex items-center gap-2 md:mt-2 mt-1">
                {ShipsInSvg}
                {enhancedProduct?.shippingLabel}
              </span>
            )}
          </div>
          <div className="pt-2 md:p-0">
            {/* {enhancedProduct?.flat_off > 0 && (
              <TodayDeal label={`Today’s Deal`} variant={`bg-todaydealBg`} />
            )} */}
            {enhancedProduct?.flat_off > 0 && (
              <div>
                <TodayDeal label={`Deal Price`} variant={`bg-todaydealBg`} />
                <span className="ml-2 text-base font-pangrammedium">
                  @ {formatCurrency(enhancedProduct?.formattedDiscountPrice)}
                </span>
              </div>
            )}
            <div className={`${styles['price']} flex items-center`}>
              <span className="text-secondarytext md:text-secondary700  text-font14 md:text-font16 font-pangrammedium mr-[4px]">
                {enhancedProduct?.formattedSellPrice}
              </span>
              {enhancedProduct?.perOff > 0 && (
                <del className="text-font12 md:text-font13 text-secondary500 font-pangramregular">
                  {enhancedProduct?.formattedOriginalPrice}
                </del>
              )}
              {enhancedProduct?.perOff > 0 && (
                <span className="text-successColor text-font12 md:text-font15 font-pangrammedium flex align-center ml-1 md:ml-2">
                  {enhancedProduct?.perOff}% Off
                </span>
              )}
            </div>
            {/* {enhancedProduct?.flat_off > 0 &&
              <DealBadge price={enhancedProduct?.formattedDiscountPrice} className="mb-2" />} */}
          </div>
        </div>
        {!isEvery5th && enhancedProduct?.shippingLabel && (
          <span className="text-secondary600 text-font12 md:text-font14 font-pangramregular tracking-wide flex items-center gap-2 md:mt-2 mt-1">
            {ShipsInSvg}
            {enhancedProduct?.shippingLabel}
          </span>
        )}
      </div>
    </div>
  );
};

export default memo(Product);
