import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const bannersdata = [
  {
    image: '/images/interior-new/get-estimation1.jpg',
    name: 'Full Home Interior',
    href: '/home-interiors-cost-calculator',
  },
  {
    image: '/images/interior-new/get-estimation2.jpg',
    name: 'Kitchen Design',
    href: '/modular-kitchen-cost-calculator',
  },
  {
    image: '/images/interior-new/get-estimation3.jpg',
    name: 'Wardrobe Design',
    href: '/modular-wardrobe-cost-calculator',
  },
];

const GetEstimation = ({ title }: any) => {
  return (
    <div className="bg-lightgrayColor py-8 md:py-14 my-3 md:my-7">
      <div className="container-fluid">
        <div className="text-center">
          <h2 className="text-lg md:text-2xl font-redhatMedium text-secondarytext tracking-wider uppercase">
            GET AN ESTIMATE FOR YOUR HOME {title ? `In ${title}` : ''}
          </h2>
          <p className="font-redhatRegular text-sm text-secondarytext tracking-wide">
            Find out the cost of designing your dream interiors today.
          </p>
        </div>
        <div className="block md:grid grid-cols-3 gap-3 mt-5 md:mt-8 whitespace-nowrap md:whitespace-normal overflow-x-auto md:overflow-hidden scrollbar-hide">
          {bannersdata.map((banner, index) => (
            <Link
              href={banner.href}
              key={index}
              className="relative inline-block md:block mr-3 md:mr-0 align-top w-[90%] md:w-full whitespace-normal"
            >
              <Image
                src={banner.image}
                alt={banner.name}
                width={600}
                height={400}
                className="rounded-xl"
              />
              <div className="flex justify-between items-center absolute bottom-0 left-0 right-0 px-4 pb-3">
                <p className=" text-white font-redhatRegular tracking-wide text-xs md:text-sm">
                  Get an Estimate price for your
                  <span className="block uppercase text-sm md:text-font17 font-redhatMedium tracking-wide pt-0.5">
                    {banner.name}
                  </span>{' '}
                </p>
                <p className="bg-white text-primaryBg font-redhatMedium px-1.5 md:px-3 py-1.5 tracking-wide rounded-full">
                  <span>Calculate Now</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GetEstimation;
