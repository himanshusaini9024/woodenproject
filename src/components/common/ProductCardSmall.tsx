'use client';
import React from 'react'
import { Button } from '@/components/ui/button';
import WsHttpsImage from './WsStaticImage/WsHttpsImage';
import CustomLink from '../CustomLink';
import formatCurrency from '@/utils/common';

export default function ProductCardSmall({ item }: any) {
  return (
    <div className="bg-white rounded p-2 max-w-44 md:max-w-64 select-none">
      <CustomLink href={item?.url}>

        <div className="rounded overflow-hidden mb-2">
          <WsHttpsImage
            src={item?.image}
            alt="Product Image"
            width={300}
            height={200}
          />
        </div>

        <div className="text-sm font-pangramregular text-secondarytext tracking-wide line-clamp-2">
          {item?.name}
        </div>
      </CustomLink>

      <div className="flex justify-normal items-center">
        <span className="text-green-500 text-font13 md:text-font17 font-pangrammedium flex align-center ">
          {item.offper > 0 && `${item.offper}%`}
        </span>
        <span className="text-secondaryColor text-font16 md:text-font19 font-pangrammedium mx-[6px]">
          {formatCurrency(item.special_price)}
        </span>
        <del className="text-font11 md:text-font14 text-secondary500 font-pangramregular">
          {formatCurrency(item.price)}
        </del>
      </div>
      <Button variant="outline" className="mt-2 py-1 rounded-full border-orange-300 text-primaryBg">
        Add to Cart
      </Button>
    </div>
  );
}
