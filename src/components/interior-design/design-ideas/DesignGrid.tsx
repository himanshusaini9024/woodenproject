import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const designsdata = [
  {
    title: 'Modular Kitchen',
    image: '/images/interior-new/mk-category.jpg',
    url: '/modular-kitchen-designs',
  },
  {
    title: 'Modular Wardrobe',
    image: '/images/interior-new/mw-category.jpg',
    url: '/modular-wardrobe-designs',
  },
  {
    title: 'Modular TV Unit',
    image: '/images/interior-new/mtu-category.jpg',
    url: '/modular-tv-units',
  },
  {
    title: 'Pooja Unit',
    image: '/images/interior-new/pooja-unit.jpg',
    url: '/home-temples',
  },
  {
    title: 'Study Unit',
    image: '/images/interior-new/study-unit.jpg',
    url: '/study-room-furniture',
  },
  {
    title: 'Full Home Interior',
    image: '/images/interior-new/full-home-interior.jpg',
    url: '/living-room-furniture',
  },
  {
    title: 'Living Room',
    image: '/images/interior-new/living-room-design.jpg',
    url: '/living-room-furniture',
  },
  {
    title: 'Master Bedroom',
    image: '/images/interior-new/master-bedroom.jpg',
    url: '/modular-beds',
  },
  {
    title: 'Kids Bedroom',
    image: '/images/interior-new/kids-bedroom.jpg',
    url: '/kids-room-furniture',
  },
  {
    title: 'Dining',
    image: '/images/interior-new/dining-room.jpg',
    url: '/dining-room-furniture',
  },
  {
    title: 'Study Room',
    image: '/images/interior-new/study-room.jpg',
    url: '/study-room-furniture',
  }
];
const DesignGrid = () => {
  return (
    <section className="bg-[#F3F3F8] mt-0 md:mt-6 my-6 md:my-10 py-6 md:py-12 ">
      <div className="container-fluid">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
            Interior Design Ideas for Every Space in Your Home
          </h2>
          <p className="text-secondarytext text-xs md:text-sm mt-1 tracking-wide font-redhatRegular">
            Whether you're starting from scratch or refreshing a room, finding
            the right interior design ...Read more
          </p>
        </div>

        {/* Grid */}
        <div className="flex flex-wrap items-start">
          {designsdata.map((service, index) => (
            <div
              key={index}
              className={`w-1/2 sm:w-1/2 lg:w-1/3 px-1 md:px-3 mb-4 md:mb-8 ${index === 3 || index === 5 || index === 9 || index === 11
                  ? '-mt-0 md:-mt-36'
                  : ''
                }`}
            >
              <Link
                href={service.url}
                className="relative block group rounded-xl overflow-hidden shadow hover:shadow-lg transition h-auto cursor-pointer"
              >
                {/* Image */}
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={500}
                  className="w-full h-full md:h-auto object-cover group-hover:scale-105 transition-transform  aspect-square md:aspect-auto"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/15 md:bg-black/30 group-hover:bg-black/10 transition rounded-xl" />

                {/* Title */}
                <div className="absolute bottom-4 left-2 md:left-4 text-white">
                  <h3 className="font-redhatMedium text-sm md:text-lg tracking-wide">
                    {service.title}
                  </h3>
                </div>

                {/* Arrow Button */}
                <button className="absolute bottom-4 right-2 md:right-4 bg-white text-black rounded-full p-1 md:p-2 shadow hover:bg-gray-200 transition">
                  <ArrowRight className="-rotate-45 text-secondarytext w-4 h-4 md:w-5 md:h-5"></ArrowRight>
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignGrid;
