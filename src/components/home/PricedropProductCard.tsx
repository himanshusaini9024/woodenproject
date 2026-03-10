import React from 'react'
import CustomLink from '../CustomLink'
import WsImage from '../common/WsImage'
import formatCurrency from '@/utils/common'

export default function PricedropProductCard({ item }: any) {
    return (
        <CustomLink href={item.link} className="bg-white p-1 block rounded-sm shadow-sm hover:shadow-md transition-all whitespace-normal">
            <WsImage src={item.image} alt={item.alt} className="mb-2 w-full h-auto rounded-sm" width={700} height={600} />
            <p className="font-pangrammedium text-secondarytext tracking-wide text-font14 md:text-font15 !leading-5 mb-2 px-1 line-clamp-2">
                {item.name}
            </p>
            <p className="font-pangrammedium text-primaryBg tracking-wide text-font18 md:text-font23 px-1">
                {formatCurrency(item.originalPrice)}
                <span className="font-pangramregular text-secondary500 text-font15 md:text-font18 line-through ml-1 md:ml-2">
                    {formatCurrency(item.price)}
                </span>
            </p>
            <ul className="mt-2 list-none md:list-disc list-inside font-pangramregular tracking-wide text-font13 md:text-sm text-secondary700 px-1 pb-2">
                {item.points.map((point: any, i: number) => (
                    <li key={i} className='pb-1'>{point}</li>
                ))}
            </ul>
        </CustomLink>
    )
}
