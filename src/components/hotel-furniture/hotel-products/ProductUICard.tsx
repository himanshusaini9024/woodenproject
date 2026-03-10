
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default function ProductUICard({ data }: any) {


    return (
        <div className='w-[48%] mx-auto md:w-[24%] mb-7 align-top cursor-pointer'>
            <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/${data.href}`}>
                <Image
                    key={data.id}
                    width={500}
                    height={550}
                    src={data.src}
                    alt={data.alt}
                    className='rounded-lg md:rounded-3xl mx-auto mb-2'
                />
                <p className='font-pangrammedium text-font14 md:text-font15 text-secondarytext text-center tracking-wide'>{data.title}</p>
            </Link>

        </div>
    )
}
