import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import CustomLink from '../CustomLink';

const services = [
  {
    title: 'Modular Kitchen',
    alt: 'Modular Kitchen designs by woodenstreet',
    image: '/images/interior-new/mk-category.jpg',
    href: '/modular-kitchen-designs',
  },
  {
    title: 'Modular Wardrobe',
    alt: 'Modular Wardrobe designs by woodenstreet',
    image: '/images/interior-new/mw-category.jpg',
    href: '/modular-wardrobe-designs',
  },
  {
    title: 'Foyer',
    alt: 'Modular Foyer designs by woodenstreet',
    image: '/images/interior-new/mtu-category.jpg',
    href: '#'
  },
  {
    title: 'Pooja Unit',
    image: '/images/interior-new/pooja-unit.jpg',
    href: '#',
    alt: 'Modular Pooja Unit designs by woodenstreet',
  },
  {
    title: 'False Ceiling',
    image: '/images/interior-new/study-unit.jpg',
    href: '#',
    alt: 'Modular False Ceiling designs by woodenstreet',
  },
  {
    title: 'Living Spaces',
    image: '/images/interior-new/full-home-interior.jpg',
    href: '#',
    alt: 'Modular Living Spaces designs by woodenstreet',
  },
];

const CategoryGrid = ({ title }: any) => {
  return (
    <section className="bg-[#F3F3F8] mt-0 md:mt-6 my-6 md:my-10 py-6 md:py-12 ">
      <div className="container-fluid">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
            {`Your One-Stop Destination For Home Interiors & Furniture ${title ? `In ${title}` : ''}`}
          </h2>
          <p className="text-secondarytext text-sm md:text-base mt-1 tracking-wide font-redhatRegular">
            From expert design to flawless installation — everything under one
            roof
          </p>
        </div>

        {/* Grid */}
        <div className="flex flex-wrap items-start">
          {services.map((service, index) => (
            <div
              key={index}
              className={`w-1/2 sm:w-1/2 lg:w-1/3 px-1 md:px-3 mb-4 md:mb-8 ${index === 3 || index === 5 ? '-mt-0 md:-mt-36' : ''
                }`}
            >
              <CustomLink
                href={service?.href}
                className="relative block group rounded-xl overflow-hidden shadow hover:shadow-lg transition h-auto cursor-pointer"
              >
                {/* Image */}
                <Image
                  src={service.image}
                  alt={service.alt}
                  loading='lazy'
                  width={600}
                  height={500}
                  className="w-full h-full md:h-auto object-cover group-hover:scale-105 transition-transform aspect-square md:aspect-auto"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/15 md:bg-black/20 group-hover:bg-black/10 transition rounded-xl" />

                {/* Title */}
                <div className="absolute bottom-4 left-2 md:left-4 text-white">
                  <h3 className="font-redhatMedium text-sm md:text-lg tracking-wide">
                    {service.title}
                  </h3>
                </div>

                {/* Arrow Button */}
                <p className="absolute bottom-4 right-2 md:right-4 bg-white text-black rounded-full p-1 md:p-2 shadow hover:bg-gray-200 transition">
                  <ArrowRight className="-rotate-45 text-secondarytext w-4 h-4 md:w-5 md:h-5"></ArrowRight>
                </p>
              </CustomLink>
            </div>
          ))}
        </div>

        {/* View All */}
        {/* <div className="text-center mt-6 md:mt-10">
                    <CustomLink href={'/home-interiors'} className="font-redhatMedium text-base uppercase  text-secondarytext tracking-wide underline hover:text-darkColor transition-all">
                        VIEW ALL SERVICES
                    </CustomLink>
                </div> */}
      </div>
    </section>
  );
};

export default CategoryGrid;
