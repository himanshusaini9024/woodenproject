import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
//import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';
import { useMediaQuery } from '@react-hook/media-query';
//import { ArrowRight } from 'lucide-react';
import PricedropProductCard from './PricedropProductCard';

const pricedropdata = [
    {
        image: 'data/bed-with-storage/brixton-sheesham-wood-bed-with-storage-drawers-king-size-honey-finish/new-logo/21.jpg',
        alt: 'Brixton Sheesham Wood Bed With Box Storage',
        name: 'Brixton Wooden Bed',
        price: '52999',
        originalPrice: '29899',
        link: '/product/brixton-sheesham-wood-bed-with-box-storage-king-size-honey-finish',
        points: ['Sheesham Wood', 'Honey Finish', 'With Storage'],
    },
    {
        image: 'data/sofa-beds/feltro-sofa-cum-bed/updated/honey/new+-IMG+/12.jpg',
        alt: 'Feltro Sheesham Wood Sofa Bed With Storage',
        name: 'Feltro Sofa-Bed',
        price: '60599',
        originalPrice: '35989',
        link: '/product/feltro-sofa-cum-bed-honey-finish',
        points: ['With Shelves', 'Sheesham Wood', 'Honey Finish'],
    },
    {
        image: 'data/dining-set/6-seater/janet-6-seater-dining-set-revised/without-bench/with-cushion/walnut/updated/new-logo/new-looks/looks/looks/4.jpg',
        alt: 'Janet Premium Sheesham Wood 6 Seater Dining Set with Cushioned Chair',
        name: 'Janet Dining Set',
        price: '64999',
        originalPrice: '44899',
        link: '/product/janet-cushioned-6-seater-dining-set-walnut-finish',
        points: ['Sheesham Wood', '6 Seater', 'Walnut Finish'],
    },
    {
        image: 'data/fabric-sofa/sibert-3-seater-fabric-sofa-chestnut-brown/Azure-Blue/11.jpg',
        alt: 'Woodenstreet fabric sofa for living room Sibert 3 Seater Fabric Sofa',
        name: 'Sibert Fabric Sofa',
        price: '30999',
        originalPrice: '18499',
        link: '/product/sibert-3-seater-fabric-sofa-azure-blue',
        points: ['3 Seater', 'Azure Blue', 'Chesterfield Design'],
    },
    {
        image: 'data/Clemency-+bed+with+mattress/Frosty+-white+/2.jpg',
        alt: 'Clemency Storage Bed with Mattress',
        name: 'Clemency Bed With Mattress',
        price: '49699',
        originalPrice: '23699',
        link: '/product/clemency-storage-bed-with-6-inch-ortho-zen-mattress-king-size-frosty-white-finish',
        points: ['Box storage', '6-inch mattress', 'Frosty White'],
    },
    {
        image: 'data/wardrobes-mdf/kestrel-3-door-dresser-wardrobe/columbian-walnut-white/new-logo/1.jpg',
        alt: 'Kestrel 3 Door Dresser Wardrobe With Mirror',
        name: 'Kestrel Wardrobe ',
        price: '21699',
        originalPrice: '15699',
        link: '/product/kestrel-3-door-dresser-wardrobe-with-mirror-columbian-walnut-white-finish',
        points: ['3-door wardrobe', 'Mirror on door', 'dual tone finish'],
    }



];


const Pricedrop = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    return (
        <>
            <div className="container mx-auto">
                <div className="bg-[#FFECEB] py-5 md:py-6 px-2 md:px-5 rounded-md my-5 md:my-14">
                    {/* Header */}
                    <div className="block md:flex justify-between items-start md:items-center mb-4 md:mb-8">
                        <div className="flex md:gap-1 flex-col items-start md:items-center">
                            <p className='flex items-start gap-x-2'>
                                <svg
                                    width="21"
                                    height="24"
                                    viewBox="0 0 21 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M20.0962 12.0011H15.6082V0.881806C15.6082 0.394761 15.2044 0 14.7063 0H6.29374C5.79555 0 5.39177 0.394761 5.39177 0.881806V12.0011H0.903841C0.118995 12.0011 -0.291519 12.9133 0.238901 13.479L9.83518 23.714C10.1928 24.0953 10.8077 24.0953 11.1651 23.714L20.7611 13.479C21.2915 12.9133 20.881 12.0011 20.0962 12.0011Z"
                                        fill="#E27A34"
                                    />
                                </svg>
                                <span className="font-pangrammedium text-primaryBg text-font21 md:text-font24 tracking-wide text-left">
                                    Price Dropped
                                </span>
                            </p>
                            <p className='block text-font15 pl-7 md:pl-0 font-pangramregular md:font-pangrammedium text-secondary700 mt-0.5 md:mt-0'>Limited Time Offer!</p>
                        </div>
                        {/* <Link href='/deal-of-the-day' className="hidden font-pangrammedium md:flex justify-between text-center items-center rounded-3xl px-4 py-2 bg-white border border-secondary400 text-secondary700 text-font14 md:text-font15 tracking-wide">
                            View All <ArrowRight className='h-5' />
                        </Link> */}
                    </div>
                    {isMobile ? (
                        <>
                            <div className="overflow-x-auto whitespace-normal scrollbar-hide">
                                <div className="grid grid-rows-2 auto-cols-[calc(50vw-1.8rem)] gap-2 grid-flow-col">
                                    {pricedropdata.map((item, index) => (
                                        <div key={index} className="w-full">
                                            <PricedropProductCard item={item} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* <Link href='/deal-of-the-day' className="font-pangrammedium max-w-36 mx-auto flex md:hidden justify-center text-center items-center rounded-3xl px-4 py-2 bg-white border border-secondary400 text-secondary700 text-font14 tracking-wide mt-5">
                                View All <ArrowRight className='h-5' />
                            </Link> */}
                        </>
                    ) : (
                        <div className="pricedropSlider">
                            <Swiper
                                slidesPerView={1}
                                spaceBetween={12}
                                navigation={true}
                                breakpoints={{
                                    768: {
                                        slidesPerView: 5,
                                        spaceBetween: 10,
                                    },
                                }}
                                modules={[Navigation]}
                                className="mySwiper"
                            >
                                {pricedropdata.map((item, index) => (
                                    <SwiperSlide key={index}>
                                        <PricedropProductCard item={item} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Pricedrop;
