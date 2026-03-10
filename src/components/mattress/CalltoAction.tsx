import React from 'react';
import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';
import { MapPin, Phone, Video } from 'lucide-react';

const CalltoAction = () => {
    const data = [
        {
            image: 'data/ws-nextjs/mattress-new/mattress-store.jpg',
            alt: 'Find a Store',
            href: 'https://www.woodenstreet.com/offline-furniture-store',
            title: 'Try out the Mattress store',
            btn: 'Find a Store',
            mbtn: 'Find a Store',
            icon: <MapPin className='w-4 h-4' />
        },
        {
            image: 'data/ws-nextjs/mattress-new/ready-to-help.jpg',
            alt: 'Ready to help',
            href: 'tel:+91-9314444747',
            title: 'We are here to help you',
            btn: '+91 9314444747',
            mbtn: 'Call Us',
            icon: <Phone className='w-4 h-4' />
        },
        {
            image: 'data/ws-nextjs/mattress-new/shop-live.jpg?v=2',
            alt: 'Shop Live from your home',
            onClick: () => window.Popin?.('open'),
            title: 'Shop live from your home now',
            btn: 'Shop Live',
            mbtn: 'Shop Live',
            icon: <Video className='w-4 h-4' />
        }
    ];

    return (
        <div className="container-fluid">
            <div className="py-7 md:py-14 border-t border-b border-secondary200">
                <p className='text-lg md:text-2xl font-redhatMedium tracking-wide text-secondarytext mb-3 md:mb-10 text-center capitalize'>
                    Still need help in Deciding?
                </p>

                <div className="flex flex-col gap-4 md:flex-row md:justify-center md:gap-10 pt-6 md:pt-0">
                    {data.map((item, index) => {
                        const content = (
                            <>
                                <figure className='overflow-hidden rounded-lg rounded-tr-[50px] md:rounded-tr-[90px] mb-3 w-1/2 md:w-full'>
                                    <WsImage
                                        src={item.image}
                                        alt={item.alt}
                                        width={100}
                                        height={100}
                                        className="w-full h-auto object-cover rounded-lg rounded-tr-[50px] md:rounded-tr-[90px] transition-all duration-200 group-hover:scale-105"
                                    />
                                </figure>

                                <div className='w-1/2 md:w-full flex flex-col items-start md:items-center'>
                                    <p className='text-secondarytext font-redhatRegular md:font-redhatMedium text-base md:text-xl tracking-wide mb-1 text-left md:text-center mx-4 md:mx-0'>
                                        {item.title}
                                    </p>

                                    {/* Desktop button */}
                                    <div className='hidden md:flex justify-center gap-2 items-center text-white bg-penguinColor border-2 border-transparent group-hover:bg-white group-hover:text-penguinColor group-hover:border-penguinColor rounded-sm mt-3 md:mx-12 py-2 px-4 duration-200 transition-all'>
                                        {item.icon}
                                        <p className='font-redhatMedium tracking-wide text-sm md:text-base text-center'>
                                            {item.btn}
                                        </p>
                                    </div>

                                    {/* Mobile button */}
                                    <div className='md:hidden flex justify-center gap-1 items-center text-white bg-penguinColor rounded-sm mt-3 mx-4 py-2 px-4'>
                                        {item.icon}
                                        <p className='font-redhatMedium tracking-wide text-sm md:text-base text-center'>
                                            {item.mbtn}
                                        </p>
                                    </div>
                                </div>
                            </>
                        );

                        // Conditional wrapper: use CustomLink or div with onClick
                        return item.onClick ? (
                            <div
                                key={index}
                                onClick={item.onClick}
                                className={`relative group flex md:block justify-between items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                    } cursor-pointer`}
                            >
                                {content}
                            </div>
                        ) : (
                            <CustomLink
                                key={index}
                                href={item.href}
                                className={`relative group flex md:block justify-between items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                    }`}
                            >
                                {content}
                            </CustomLink>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CalltoAction;
