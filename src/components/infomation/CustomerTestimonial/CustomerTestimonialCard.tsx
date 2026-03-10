import Ratings from '@/components/common/Ratings'
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage'
import CustomLink from '@/components/CustomLink'
import { convertDate } from '@/utils/common'
import React from 'react'

export default function CustomerTestimonialCard({review}:any) {
    return (
        <div className='bg-white shadow-sm mb-3 border border-secondary200 rounded-sm transition-all p-2'>
            <div className="relative h-60 mb-3 rounded-sm group overflow-hidden">
                <WsHttpsImage
                    className='w-full h-full object-contain rounded-sm '
                    key={review?.id}
                    src={review?.imageUrl}
                    quality={100}
                    height={100}
                    width={100}
                    alt={review?.alt}
                />
                {review?.productUrl && <CustomLink
                    href={review?.productUrl}
                    className="absolute bottom-10 left-0 right-0 text-center inline-block bg-white max-w-32 mx-auto py-1.5 tracking-wide shadow-sm text-sm rounded-sm text-secondarytext font-redhatRegular
               opacity-0 translate-y-2 transition-all ease-in-out group-hover:opacity-100 group-hover:translate-y-0"
                >
                    View Product
                </CustomLink>}
            </div>

            <p className="font-redhatMedium text-secondarytext tracking-wide text-left text-sm mb-2 truncate min-h-5">
                {review.title}
            </p>

            <div className='flex justify-between items-center'>
                <Ratings star={review?.star} />
                <p className="font-redhatRegular text-secondary600 text-xs tracking-wide">
                    {convertDate(review.createdAt)}
                </p>
            </div>
            <div className='font-redhatRegular text-left text-font13 leading-5 py-4 mt-2 text-secondary600 tracking-wide h-28 min-h-28 overflow-y-auto scrollbar-hide'>{review.text}</div>


            <p className='text-left font-redhatRegular text-darkColor tracking-wide mt-2 min-h-10'>
                {review.name}
            </p>

        </div>)
}
