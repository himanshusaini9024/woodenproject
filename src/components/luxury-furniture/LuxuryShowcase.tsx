import { useMediaQuery } from '@react-hook/media-query';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// import TextExpand from '../common/TextExpand';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';


interface luxuryPageProps {
    isMobile: boolean;
    items: {
        title: string;
        headingtag?: string;
        subtitle?: string;
        categories: any;
    };
}
export default function Luxuryshowcase({ items }: luxuryPageProps) {
    const isMobile = useMediaQuery('(max-width: 768px)');
    return (
        <section className='container-fluid mx-auto my-5 md:px-0 md:my-7'>
            <div className='py-5 text-center'>
                <div
                    className="text-center pb-0 md:pb-0 md:text-left text-xl md:text-2xl tracking-wide font-redhatMedium text-secondarytext whitespace-nowrap"
                    dangerouslySetInnerHTML={{ __html: items?.title }}
                />
                {/* <TextExpand content={items?.subtitle} isHtml={true} hasSymbols={false} className='text-secondary600 !text-font12 font-redhatRegular ml-0 md:text-left mx-auto md:ml-0  md:w-full' /> */}
            </div>
            {isMobile ? (
                <div className='grid grid-rows-2 grid-cols-3 gap-y-3.5 gap-x-2 pb-6 md:pb-5'>
                    {items?.categories?.map((item: any) => {
                        return (
                            <CustomLink href={item?.href} className='mx-auto text-center' key={item?.id} webengageEvent="Category Showcase Clicked"
                                webengageProps={{
                                    "Banner Name": item?.alt,
                                    'Banner Category': 'Category Showcase',
                                    "section": "Category Showcase Swiper",
                                    Source: 'Home'
                                }}>
                                <WsImage
                                    src={item?.image}
                                    alt={item?.alt}
                                    width={192}
                                    height={163}
                                    quality={100}
                                    className='rounded-md mb-1 min-w-24 min-h-24 md:h-auto md:w-auto'
                                />
                                <p className='text-center font-redhatMedium text-darkColor tracking-wide text-font13 pt-1 md:px-0'>{item.name}</p>
                            </CustomLink>
                        );
                    })}
                </div>

            ) : (
                <Swiper
                    slidesPerView={5}
                    spaceBetween={10}
                    navigation={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    {items?.categories?.map((item: any) => (
                        <SwiperSlide key={item?.id}>
                            <CustomLink href={item?.href} className='mx-auto text-center group'>
                                <figure className='overflow-hidden rounded-lg transition-all'>
                                    <WsImage
                                        src={item?.image}
                                        alt={item?.alt}
                                        width={500}
                                        height={500}
                                        quality={100}
                                        className="rounded-md group-hover:scale-110 transition-all"
                                    />
                                </figure>
                                <p className="text-center font-redhatMedium pt-2 md:p-5 text-darkColor tracking-wide text-xs md:text-font15 group-hover:text-primaryBg transition-all">
                                    {item?.name}
                                </p>
                            </CustomLink>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}

        </section>
    )
}
