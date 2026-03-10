import React from 'react'

import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';
import WishlistIcon from '../common/WishlistIcon';
import { checkMark } from '../CommonSvg';
import Ratings from '../common/Ratings';
import ProductCartPrice from '../common/ProductCartPrice';
import { getProductOff } from '@/hooks/useEnhancedProduct';
import Image from 'next/image';
export default function ProductCard({ topSelling, whatsappLink }: any) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-3">
            {topSelling?.map((item: any) => (
                <div key={item?.product_id} className="shadow-md mb-4 rounded-radius8 bg-white block">
                    <div className="relative rounded-radius8 overflow-hidden pb-3">
                        <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item?.url}`}>
                            <figure className="overflow-hidden mb-1">
                                <WsImage
                                    src={item?.image}
                                    alt={item?.alt}
                                    title={item?.name}
                                    key={`main-${item?.product_id}`}
                                    height={100}
                                    width={100}
                                    className="w-full h-full object-cover rounded-t-radius8 scale-100 hover:scale-105 transition-all"
                                />
                            </figure>
                        </CustomLink>

                        {item?.badge && <p className="absolute top-2 left-2 w-24 md:w-28 bg-warning400 py-1.5  tracking-wide text-center font-redhatMedium text-font13 text-penguinColor rounded-radius2">
                            {item.badge}
                        </p>}
                        {/* Favourite */}
                        <WishlistIcon
                            productId={item?.product_id}
                            className="top-2 right-2 bg-penguinColor/40"
                            iconSize={20}
                            product={item}
                        />
                    </div>

                    <CustomLink
                        href={item.url}
                        className="px-3 tracking-wide font-redhatMedium text-base md:text-lg line-clamp-2 text-penguinColor hover:text-penguinColor/70 transition-colors duration-200"
                    >
                        {item.name}
                    </CustomLink>
                    {/* Ratings */}
                    <div className="flex justify-between px-3 py-2">
                        {item?.rating != 0 && <>
                            <div className="flex gap-2 font-redhatRegular text-sm text-secondarytext">
                                <Ratings star={item?.star} /> {item?.star}/5<span>(1405) </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Image src='/images/mattress/google.svg' alt="Google icon" width="20" height="20" />
                                <p className="font-redhatRegular text-sm text-secondarytext tracking-wide">
                                    4.8
                                </p>
                            </div>
                        </>}
                    </div>

                    {/* 3 Desc + Check Icon */}
                    <ul className="px-3 pt-2 pb-4 space-y-2 md:min-h-[120px]">
                        {item?.desc?.map((d: any, i: any) => (
                            <li
                                key={i}
                                className="flex items-start tracking-wide gap-2 text-font13 font-redhatRegular text-secondary600"
                            >
                                {checkMark}
                                <p className='flex-1'>{d}</p>
                            </li>
                        ))}
                    </ul>

                    <p className="border-b border-secondary200 mx-4" ></p>
                    <div className="flex justify-between flex-wrap pt-3 px-3">

                        {/* SIZE */}
                        <div className="flex items-center gap-1">
                            <span className="font-redhatMedium text-font12 text-secondarytext">
                                Size:
                            </span>

                            {item?.option?.size?.length > 0 ? (
                                item?.option?.size?.map((s: any, i: any) => (
                                    <span
                                        key={i}
                                        className="font-redhatRegular tracking-wide text-font11 md:text-xs text-secondarytext bg-secondary px-2 py-1 rounded-xl hover:text-penguinColorMain transition-colors duration-200  cursor-pointer"
                                    >
                                        {s}
                                    </span>
                                ))
                            ) : (
                                <span className="text-secondary600 text-xs">—</span>
                            )}
                        </div>

                        {/* HEIGHT */}
                        <div className="flex items-center gap-1">
                            <span className="font-redhatMedium text-font12 text-secondarytext">
                                Height:
                            </span>

                            {item?.option?.height?.length > 0 ? (
                                item?.option?.height?.map((h: any, i: any) => (
                                    <span
                                        key={i}
                                        className="font-redhatRegular text-font11 md:text-font13 text-secondarytext bg-secondary px-2 py-1 rounded-xl hover:text-penguinColorMain transition-colors duration-200  cursor-pointer"
                                    >
                                        {h}
                                    </span>
                                ))
                            ) : (
                                <span className="text-secondary600 text-xs">—</span>
                            )}
                        </div>

                    </div>

                    {/* Price & Discount */}
                    <div className="pt-6 px-3">
                        {/* <p className="font-redhatRegular text-font12 md:text-font13 text-secondarytext tracking-wide">
                            Starting From
                        </p> */}
                        <span className="flex gap-2 items-baseline">
                            <ProductCartPrice
                                verison={2}
                                special_price={item.special_price}
                                price={item.price}
                                offper={getProductOff({
                                    price: Number(item.price),
                                    special_price: Number(item.special_price),
                                })}
                            />
                        </span>
                    </div>

                    {/* Store Near Me & Buy Now */}
                    <div className="flex gap-2 pt-5 pb-4 px-3 group">
                        {item.store_page &&
                            <CustomLink
                                href={whatsappLink}
                                target='_blank'
                                className="flex justify-center px-2 tracking-wide flex-1 rounded-sm bg-penguinLightColor text-penguinColorMain font-redhatMedium border border-penguinColorMain text-sm items-center transition-all duration-150"
                            >
                                <svg className="stroke-current" width="22" height="22" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.5 13.0864V19.5C4.5 19.6989 4.57902 19.8897 4.71967 20.0303C4.86032 20.171 5.05109 20.25 5.25 20.25H18.75C18.9489 20.25 19.1397 20.171 19.2803 20.0303C19.421 19.8897 19.5 19.6989 19.5 19.5V13.0865" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                                    <path d="M5.06573 3.75H18.9343C19.0973 3.75 19.2558 3.80309 19.3859 3.90124C19.516 3.99939 19.6106 4.13725 19.6554 4.29396L21 9H3L4.34458 4.29396C4.38936 4.13725 4.48396 3.99939 4.61408 3.90124C4.7442 3.80309 4.90274 3.75 5.06573 3.75Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                                    <path d="M9 9V10.5C9 11.2956 8.68393 12.0587 8.12132 12.6213C7.55871 13.1839 6.79565 13.5 6 13.5C5.20435 13.5 4.44129 13.1839 3.87868 12.6213C3.31607 12.0587 3 11.2956 3 10.5V9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                                    <path d="M15 9V10.5C15 11.2956 14.6839 12.0587 14.1213 12.6213C13.5587 13.1839 12.7956 13.5 12 13.5C11.2044 13.5 10.4413 13.1839 9.87868 12.6213C9.31607 12.0587 9 11.2956 9 10.5V9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                                    <path d="M21 9V10.5C21 11.2956 20.6839 12.0587 20.1213 12.6213C19.5587 13.1839 18.7956 13.5 18 13.5C17.2044 13.5 16.4413 13.1839 15.8787 12.6213C15.3161 12.0587 15 11.2956 15 10.5V9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                                Store Near Me
                            </CustomLink>}
                        <CustomLink
                            href={item.url}
                            target='_blank'
                            className="rounded-sm tracking-wide bg-penguinColorMain flex-1 text-penguinLightColor group-hover:bg-blue-900 font-redhatMedium text-sm text-center py-2 transition-all duration-150"
                        >
                            Buy Now
                        </CustomLink>
                    </div>
                </div>
            ))}
        </div>
    )
}
