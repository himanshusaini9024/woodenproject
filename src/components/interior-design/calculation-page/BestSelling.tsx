import WsImage from '@/components/common/WsImage'
import CustomLink from '@/components/CustomLink'
import { ArrowRight } from 'lucide-react'
import React from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useDispatch } from 'react-redux'
import { openProjectInfoModal } from '@/store/modal/projectInfoModalSlice'


export default function BestSelling({ bestSeller }: any) {
    const dispatch = useDispatch();

    return (
        <div className='container-fluid py-12'>
            <div className='block md:flex justify-between items-center mb-3 md:mb-5 mt-6 md:mt-0'>
                <h2 className='text-lg md:text-xl text-secondarytext font-redhatMedium tracking-wide text-center md:text-left'>
                    {bestSeller.title}
                </h2>
                {bestSeller?.cta && <CustomLink href={bestSeller.cta.href}
                    className='hidden md:flex gap-2 items-center text-sm font-redhatMedium text-secondarytext rounded-full px-4 py-2 border border-secondary200 hover:bg-lightgrayColor transition-all'>
                    {bestSeller.cta.label}
                    <ArrowRight className='text-secondary700 w-5 h-5' />
                </CustomLink>}
            </div>
            <Swiper
                slidesPerView={1.3}
                spaceBetween={10}
                navigation={true}
                breakpoints={{
                    768: {
                        slidesPerView: 1.3,
                        spaceBetween: 10,
                    },
                    1024: {
                        slidesPerView: 3.8,
                        spaceBetween: 10,
                    },
                }}
                modules={[Navigation]}
                className="mySwiper rounded-sm"
            >
                {bestSeller?.data?.map((item: any, index: number) => (
                    <SwiperSlide key={index}>
                        <div className="overflow-hidden group relative">
                            <WsImage
                                src={item.image}
                                alt={item.alt}
                                width={500}
                                height={300}
                                className="rounded-lg w-auto h-auto aspect-square object-cover"
                            />
                            <p className="text-left text-sm md:text-font15 font-redhatMedium text-secondarytext tracking-wide mt-2">{item.name}</p>
                            <button className='bg-primaryBg text-white font-redhatRegular text-sm px-4 py-1.5 rounded-full absolute left-0 right-0 bottom-10 max-w-32 mx-auto opacity-0 group-hover:opacity-100 transition-all' onClick={() =>
                                dispatch(openProjectInfoModal({
                                    id: item.id,
                                    title: item.name,
                                    image: item.image,
                                    alt: item.alt,
                                    description: item.description,
                                    cta: item.cta,
                                    price: item.price
                                }))
                            }>Get a Quote</button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            {bestSeller?.cta && <CustomLink href={bestSeller.cta.href} className='flex md:hidden gap-2 justify-center items-center text-sm font-redhatMedium text-secondarytext rounded-full my-5 md:my-0 underline uppercase '>
                {bestSeller.cta.label}
                <ArrowRight className="text-secondary700 w-5 h-5" />
            </CustomLink>}
        </div>
    )
}


