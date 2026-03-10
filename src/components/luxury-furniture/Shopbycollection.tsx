import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useMediaQuery } from '@react-hook/media-query';
import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';


interface ShopByCollectionProps {
    isMobile: boolean;
    items: {
        title: string;
        headingtag?: string;
        subtitle?: string;
        categories: any;
    };
}

export default function Shopbycollection({ items }: ShopByCollectionProps) {
    const isMobile = useMediaQuery('(max-width: 768px)');
    return (
        <section className='container-fluid mx-auto py-0 md:py-6'>
            <div className="border-t border-secondary200 pt-10">
                {items.title && (
                    <div className=" text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext md:block text-center pb-4 md:py-5">
                        Shop By Collection
                    </div>
                )}

                <Swiper
                    slidesPerView={1.5}
                    spaceBetween={10}
                    navigation={!isMobile}
                    modules={[Navigation]}
                    breakpoints={{
                        1400: {
                            slidesPerView: 3,
                            spaceBetween: 10,
                            allowTouchMove: false,
                        },
                    }}
                >
                    {items?.categories?.map((item: any) => {
                        return (
                            <SwiperSlide key={item?.product_id}>
                                <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item?.href}`} className="mb-3 relative block ml-0.5 group" webengageEvent="Collection Carousel"
                                    webengageProps={{
                                        "Banner Name": item?.alt,
                                        'Banner Category': 'Collection Carousel',
                                        "section": "Collection Carousel ",
                                        Source: 'Luxury'
                                    }}>
                                    <WsImage
                                        src={item?.image}
                                        alt={item?.alt}
                                        title={item?.name}
                                        key={`main-${item?.product_id}`}
                                        width={1000}
                                        height={650}
                                        quality={100}
                                        className={`rounded-lg object-cover group-hover:grayscale transition-all`}
                                    />
                                </CustomLink>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div >
        </section>

    )
}
