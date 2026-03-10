

import React from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { ArrowRight } from 'lucide-react'
import CustomLink from '@/components/CustomLink'
import WsImage from '@/components/common/WsImage'

export default function Glimpse({ data }: any) {
    const bannerProject = data[0];
    const projects = data;
    if (!bannerProject) return null;
    return (
        <div className='py-10 md:py-20 md:pb-0'>
            <WsImage src='data/hotel-furniture/hotel-banner.jpg' alt='Projects Hotels' width={1500} height={600} className='w-full block min-h-64 md:min-h-96' />
            <div className='container-fluid mx-auto !-mt-32 md:!-mt-60 px-4'>
                <div className='mb-5 md:mb-10 flex-row-reverse md:flex-row flex justify-center md:justify-between items-start'>
                    <div>
                        <h2 className='font-pangramregular md:font-pangramregular text-center md:text-left text-font20 md:text-font28 tracking-wider text-white font-light'>Our Luxury Hotel & Villa Projects</h2>
                        <p className='font-pangramlight md:font-pangramregular text-center md:text-left text-white tracking-wider mt-1 text-font13 md:text-font15'>Inspired Stays, Timeless Designs</p>
                        <span className='w-20 mx-auto md:ml-0 border border-primaryBg block mt-3'></span>
                    </div>
                    <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture/our-projects#our-projects`} className='text-gray-50 font-pangramregular rounded-3xl gap-1 tracking-wide hidden md:flex justify-between items-center border px-4 py-2'>
                        View All <ArrowRight className='w-5' />
                    </CustomLink>
                </div>
                <div className='-mr-3 md:mr-auto'>
                    <Swiper
                        loop
                        slidesPerView={1.3}
                        spaceBetween={5}
                        navigation={true}
                        modules={[Navigation]}
                        breakpoints={{
                            1366: {
                                slidesPerView: 4,
                                spaceBetween: 10,
                            },
                        }}>
                        {projects?.map((data: any) => (
                            <SwiperSlide key={data?.project_id}>
                                <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture/our-projects/${data?.href}`} className='relative block'>
                                    <figure className='!overflow-hidden min-h-48 md:min-h-60 relative rounded-xl'>
                                        <WsImage
                                            src={data?.cover_img}
                                            alt={`${data?.alt ?? 'Projects Hotels'}`}
                                            fill
                                            className='rounded-xl block border-2 border-solid border-white hover:grayscale transition-all w-full h-full' />
                                    </figure>
                                    <p className='font-pangramregular text-sm md:text-font17 tracking-wide text-white absolute bottom-0 text-center left-0 right-0 pb-3 md:pb-5 bg-gradient-to-t from-secondarytext to-transparent mx-0.5 rounded-b-xl'>
                                        {data?.title}
                                    </p>
                                </CustomLink>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture/our-projects/${bannerProject.href}`} className='text-white max-w-60 mx-auto bg-primaryBg font-pangramregular rounded-3xl gap-1 tracking-wide md:hidden mt-5 flex justify-center items-center border-0 px-4 py-2'>
                    View All <ArrowRight className='w-5' />
                </CustomLink>
            </div>
        </div>
    )
}
