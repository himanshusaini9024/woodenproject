import React from 'react';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';

const MattressSizes = () => {
  const data = [
    {
      image: 'data/ws-nextjs/mattress-new/king-size-mattress.jpg',
      title: 'King Size Mattress',
      alt: 'Image King Mattress Online',
      href: '/king-size-mattress',
    },
    {
      image: 'data/ws-nextjs/mattress-new/queen-size-mattress.jpg',
      title: 'Queen Size Mattress',
      alt: 'Image Queen Mattress Online',
      href: '/queen-size-mattress',
    },
    {
      image: 'data/ws-nextjs/mattress-new/single-size-mattress.jpg',
      title: 'Single Bed Mattress',
      alt: 'Image Single Mattress Online ',
      href: '/single-bed-mattress',
    },
    {
      image: 'data/ws-nextjs/mattress-new/double-size-mattress.jpg',
      title: 'Double Bed Mattress',
      alt: 'Image Double Mattress Online',
      href: '/double-bed-mattress',
    },
  ];
  return (
    <section className='md:mt-4 py-8 md:py-12 bg-white'>
      <div className="container-fluid">
        <p className="text-center font-redhatMedium text-font17 md:text-2xl text-secondarytext tracking-wide mb-5">
          Mattress By Size
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-5 md:max-w-5xl md:mx-auto">
          {data.map((item, index) => (
            <CustomLink href={item.href} key={index} className="inline-block group">
              <WsImage
                src={item.image}
                alt={item.alt}
                width={100}
                height={100}
                className="w-32 md:w-44 h-32 md:h-44 mx-auto"
              />
              <p className="font-redhatRegular text-font12 group-hover:text-penguinColor md:text-base text-secondarytext tracking-wide pt-2 md:pt-1 text-center duration-200">
                {item.title}
              </p>
            </CustomLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MattressSizes;
