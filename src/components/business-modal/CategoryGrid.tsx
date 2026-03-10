import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useDispatch } from 'react-redux';

const CategoryGridData = () => {
  const dispatch = useDispatch();

  const categories = [
    {
      title: "Hospitality Furniture",
      img: "images/bulk-order/hospitality.jpg",
      href: "/hotel-furniture",
      items: [
        { name: "Reception & Lobby" },
        { name: "Bedroom" },
        { name: "Restaurant & Bar" },
        { name: "Outdoor Furniture" },
      ],
    },
    {
      title: "Office Spaces",
      img: "images/bulk-order/office-space.jpg",
      href: "/office-furniture",
      items: [
        { name: "Workstations" },
        { name: "Conference & Meeting" },
        { name: "Reception & Waiting Area" },
        { name: "Storage Solutions" },
      ],
    },
    {
      title: "Residential Furniture",
      img: "images/bulk-order/residential.jpg",
      href: "/home-interiors",
      items: [
        { name: "Bedroom" },
        { name: "Living Room" },
        { name: "Dining Room" },
        { name: "Kitchens & Storage" },
      ],
    },
  ];

  return (
    <section className="bg-[#F3F3F8] mt-0 md:mt-6 my-6 md:my-10 py-6 md:py-14">
      <div className="container-fluid">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
            One-Stop Shop For All Things
          </h2>
          <p className="text-secondarytext text-sm md:text-base mt-1 tracking-wide font-redhatRegular">
            From expert design to flawless installation — everything under one
            roof
          </p>
        </div>

        {/* Category Grid */}
        <div className="flex justify-center flex-wrap md:flex-row md:justify-between gap-3 md:gap-0 px-0 md:px-20">
          {categories.map((cat, i) => (

            <Link href={cat.href} key={i} className='w-[48%] md:w-[32%] mb-4 md:mb-0' target='_blank'>

              <Image
                src={cat.img}
                alt={cat.title}
                width={400}
                height={400}
                className="rounded-lg mb-3 transition duration-500 grayscale-0 hover:grayscale"
              />

              <p className="text-base md:text-xl font-redhatMedium text-secondarytext tracking-wide text-center md:text-left">
                {cat.title}
              </p>
              <p className="my-3 hidden md:block">
                {cat.items.map((item, j) => (
                  <span key={j} className="list-disc w-full text-darkColor font-redhatRegular text-font15 mb-3 tracking-wide flex items-center gap-3 ">
                    <i className='bg-secondarytext w-1 h-1 rounded-full inline-block'></i>
                    {item.name}
                  </span>
                ))}
              </p>
            </Link>

          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center pt-0 md:pt-10">
          <button
            className="bg-primaryBg font-redhatMedium text-base tracking-wide text-white px-10 py-2 rounded-full hover:bg-yellow-700 transition"
            onClick={() => {
              dispatch(
                setConsultationModalState({
                  sourceId: 40,
                  title: 'Get Free Consultation',
                  notes:
                    'Lead from CTA Label: Your One-Stop Destination For Home Interiors & Furniture',
                })
              );
            }}
          >
            Book A <span className="text-yellow-200">FREE</span> Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryGridData;
