
import formatCurrency from '@/utils/common'
import Image from 'next/image'
import React from 'react'
// import { InstantDiscount } from '../bank-offers';

interface DealPriceProps {
    special_price: number;
    flat_off: number;
}


export default function DealPriceBadge({ special_price, flat_off }: DealPriceProps) {
    let discountPriceFlat: number = (special_price - flat_off);
    const twoper: number = parseInt(process.env.NEXT_PUBLIC_BRAND_DISCOUNT || '0');
    if (discountPriceFlat > 20000 && twoper != 0) {
        discountPriceFlat = discountPriceFlat - ((discountPriceFlat * twoper) / 100);
    }

    const extraOff = special_price - discountPriceFlat;
    if (flat_off <= 0) return null;

    return (
        <div className='!bg-white py-2 md:py-0'>
            <div className={`md:w-3/4 px-3 py-2 rounded-sm  w-11/12 mx-auto md:ml-0 font-pangramregular bg-lightgrayColor border border-secondary200  `}>
                <div className='flex justify-between items-center'>
                    <div className='flex justify-start gap-2 items-center'>
                        <Image src='/images/product-detail-new/deal-price-tag.png' alt="Deal price tag" width={63} height={55} className='-ml-4 md:ml-auto' />
                        <p className='font-pangrammedium text-font19 text-secondarytext tracking-wide text-left'>Get at {formatCurrency(discountPriceFlat)}
                            {discountPriceFlat > 20000 && Number(process.env.NEXT_PUBLIC_BRAND_DISCOUNT) > 0 && <span className='block font-pangramregular text-secondary600 text-font12'>With Coupons</span>}
                            <span className='block font-pangramregular text-secondary600 text-font12'>Limited Time Offer!</span>
                        </p>
                    </div>
                    <div>
                        <p className='bg-successColor px-2 md:px-3 py-1.5 rounded-sm text-white font-pangrammedium tracking-wide text-font13 md:text-sm mb-1'>Extra {formatCurrency(extraOff)} Off</p>
                        {/* <p className='font-pangrammedium text-sm tracking-wide text-primaryBg text-right cursor-pointer'>{InstantDiscount("Know More")} </p> */}
                    </div>
                </div>
            </div>
        </div>
    )
}
