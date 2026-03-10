import { getProductOff } from '@/hooks/useEnhancedProduct';
import { useMediaQuery } from "@react-hook/media-query";
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import ProductCartPrice from '../common/ProductCartPrice';
import Ratings from '../common/Ratings';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import CtaButton from '../homenew/CtaButton';

export default function ProductCarousel({ items }: any) {
    const isMobile = useMediaQuery('(max-width: 768px)');
    return (
        <div className={`container-fluid mx-auto rounded-lg`} style={{ backgroundColor: items?.bgColor || 'transparent' }}>
            <div className={`py-5 px-0 md:py-7 my-0 ${items?.bgColor && 'md:px-7'} `} >
                <div className="flex items-center justify-between mb-4 md:mb-6">
                    <div>
                        <h3 className="text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext">
                            {items?.title}
                        </h3>
                        {items?.subtitle && (
                            <p className="hidden md:block text-secondary700 font-redhatRegular tracking-wide text-xs md:text-sm">
                                {items.subtitle}
                            </p>
                        )}
                    </div>
                    {items?.cta?.href && (
                        <CtaButton href={items.cta.href} label={items.cta.label} webengageEvent='Product Carousel' />
                    )}
                </div>

                <Swiper
                    slidesPerView={1.8}
                    spaceBetween={10}
                    navigation={!isMobile}
                    modules={[Navigation]}
                    breakpoints={{
                        1366: {
                            slidesPerView: 4,
                            spaceBetween: 10,
                            allowTouchMove: false,
                        },
                    }}
                >
                    {items?.products?.map((item: any) => {
                        return (
                            <SwiperSlide key={item?.product_id}>

                                <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item?.url}`} className="bg-white rounded-lg shadow-md p-1.5 mb-3 relative block ml-0.5" webengageEvent="Product Carousel"
                                    webengageProps={{
                                        "Banner Name": item?.alt,
                                        'Banner Category': 'Product Carousel',
                                        "section": "Product Carousel ",
                                        Source: 'Home'
                                    }}>
                                    <figure className='bg-lightgrayColor md:min-h-48'>
                                        <WsImage
                                            src={item?.image}
                                            alt={item?.alt}
                                            title={item?.name}
                                            key={`main-${item?.product_id}`}
                                            width={700}
                                            height={650}
                                            quality={100}
                                            className={`w-auto h-auto transition-opacity duration-500 ease-in-out mx-auto rounded-lg`}
                                        />
                                    </figure>
                                    <p className="px-1 mt-2 mb-2 min-h-8 md:min-h-10 text-font13 md:text-sm font-medium font-redhatRegular tracking-wide text-secondarytext line-clamp-2 text-ellipsis overflow-hidden">
                                        {item.name}
                                    </p>
                                    <ul className='flex justify-start items-center gap-2  mb-2 md:mb-3 min-h-5'>
                                        {item?.star > 0 && (
                                            <Ratings star={item?.star} rating={item?.rating} />
                                        )}
                                    </ul>
                                    <ProductCartPrice
                                        special_price={item.special_price}
                                        price={item.price}
                                        offper={getProductOff({
                                            price: Number(item.price),
                                            special_price: Number(item.special_price),
                                        })}
                                    />
                                </CustomLink>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </div>
    );
}
