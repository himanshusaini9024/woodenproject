import Image from 'next/image';
import React from 'react';

export default function services() {
  const info = [
    {
      image: '/images/mattress/10-year-icon.svg',
      text: '10 Years Warranty',
      alt: 'Mattress Warranty '
    },
    {
      image: '/images/mattress/Container.svg',
      text: 'Free & Fast Shipping',
      alt: 'Mattress Free & Fast Shipping '
    },
    {
      image: '/images/mattress/high-resilience.svg',
      text: 'High Resilience Foam',
      alt: 'Mattress High Resilience Foam'
    },
    {
      image: '/images/mattress/experience-store.svg',
      text: '100+ Experience Store',
      alt: 'Mattress Online Experience Store'
    },
    {
      image: '/images/mattress/star-icon.svg',
      text: '10K 5 Star Review',
      alt: 'Mattress Star Review'
    },
  ];

  // Memoize duplicated list for infinite loop effect
  const loopData = [...info, ...info];

  return (
    <div className='container-fluid overflow-hidden px-sm-0'>
      <ul className='flex w-max animate-infinitescroll'>
        {loopData.map((item, index) => (
          <li
            key={index}
            className="!flex !items-center px-3 md:px-8 py-3 !w-auto"
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={32}
              height={32}
              className="w-7 md:w-8 h-7 md:h-8"
            />
            <p className="text-sm md:text-lg font-redhatRegular tracking-wide pl-1 md:pl-2">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

