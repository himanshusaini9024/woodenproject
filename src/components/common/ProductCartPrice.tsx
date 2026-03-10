import React from 'react';
import formatCurrency from '@/utils/common';
import { downPriceSvg } from '@/components/CommonSvg';

interface ProductCartPriceProps {
    special_price: number;
    price: number;
    offper: number;
    verison?: number;
}

const ProductCartPrice: React.FC<ProductCartPriceProps> = ({ special_price, price, offper, verison }) => {

    if (verison == 2) {
        return (
            <div className="flex justify-normal items-center tracking-wide">
                <span className="text-penguinColorMain text-lg md:text-xl font-redhatMedium">
                    {formatCurrency(special_price)}
                </span>
                {((price - special_price) > 0) &&
                    <del className="text-xs md:text-sm text-secondary500 font-redhatRegular mx-1">
                        {formatCurrency(price)}
                    </del>}
                {offper > 0 && (
                    <span className="text-successColor text-sm md:text-base font-redhatMedium flex items-center">
                        {`${offper}%`} OFF
                    </span>
                )}
            </div>
        );
    }
    return (
        <div className="flex justify-normal items-center mb-2 md:mb-3">
            {offper > 0 && (
                <span className="text-successColor text-sm md:text-font17 font-pangrammedium flex items-center">
                    {downPriceSvg}
                    {`${offper}%`}
                </span>
            )}
            <span className="text-secondarytext text-font17 md:text-font19 font-pangrammedium mx-[6px]">
                {formatCurrency(special_price)}
            </span>
            {((price - special_price) > 0) &&
                <del className="text-xs md:text-font14 text-secondary500 font-pangramregular">
                    {formatCurrency(price)}
                </del>}
        </div>
    );
};

export default ProductCartPrice;
