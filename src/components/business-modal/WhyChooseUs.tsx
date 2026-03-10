import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const Interiorfeatures = [
  {
    icon: 'data/ws-nextjs/design-ideas/happy-customer.png',
    title: '20 Lakh+',
    subtitle: 'Happy Customers',
    alt: 'Happy Customers',
  },
  {
    icon: 'data/ws-nextjs/design-ideas/truck.png',
    title: '45 Days*',
    subtitle: 'Delivery & Installation',
    alt: 'Delivery & Installation',
  },
  {
    icon: 'data/ws-nextjs/design-ideas/warranty.png',
    title: '100+',
    subtitle: 'Project Done',
    alt: 'Project',
  },
  {
    icon: 'data/ws-nextjs/design-ideas/design.png',
    title: '300+',
    subtitle: 'Design Experts',
    alt: 'Design Experts',
  },
  {
    icon: 'data/ws-nextjs/design-ideas/manufacture.png',
    title: '15 Lakh Sq. Ft.',
    subtitle: 'Manufacturing Facility',
    alt: 'Manufacturing Facility',
  },
  {
    icon: 'data/ws-nextjs/design-ideas/scale.png',
    title: 'Customize',
    subtitle: 'Designs for Your Space',
    alt: 'Furniture Design',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#F3F3F8]  md:bg-white pt-5 md:pt-14 md:pb-8 px-3 md:px-0">
      <div className="container-fluid bg-white rounded-lg">
        {/* Title */}
        <div className="text-center mb-5 md:mb-14 pt-5 md:pt-0">
          <h2 className="text-lg md:text-3xl font-redhatMedium md:font-redhatRegular text-darkColor">
            Why Choose Wooden Street
          </h2>
          <p className="text-sm md:text-font15 text-secondarytext md:mt-1 font-redhatRegular tracking-wide">
            For Your Interior Design Needs
          </p>
          <p className="border-b w-40 mx-auto pt-3 md:pt-5" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start justify-center md:py-5">
          {/* Left Content */}
          <div>
            <div>
              <div className="hidden md:block text-font23 font-redhatMedium text-secondarytext tracking-wide">
                Your Trusted Partner for{' '}
                <h1 className="hidden md:inline-block text-font23 font-redhatMedium text-secondarytext tracking-wide">
                  {' '}
                  Bulk Orders
                </h1>
              </div>
            </div>

            <p className="hidden md:block text-secondarytext mb-4 tracking-wide text-sm font-redhatRegular">
              From concept to delivery, we ensure interiors that impress and
              last.
            </p>
            <p className="hidden md:block w-40 border-b" />

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-5 md:gap-8 text-sm pt-5">
              {Interiorfeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${feature.icon}`}
                    width={50}
                    height={50}
                    alt={feature.alt}
                    quality={100}
                    className="w-10 h-10 md:w-12 md:h-12"
                  />
                  <p>
                    <strong className="font-redhatMedium text-darkColor text-sm md:text-xl tracking-wide">
                      {feature.title}
                    </strong>
                    <span className="block text-xs md:text-sm text-secondarytext font-redhatRegular tracking-wide">
                      {feature.subtitle}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Button */}
            <button>
              <Link
                href={'/hotel-furniture/howitwork'}
                target="_blank"
                className="hidden md:block mt-10 px-5 font-redhatMedium py-3 tracking-wide bg-primaryBg text-white rounded-full hover:bg-primary800 transition-all"
              >
                How We Work
              </Link>
            </button>
          </div>

          {/* Right Image / Video */}
          <div className="relative flex items-center justify-center">
            {/* Layer 3 - Background Circle */}
            <div className="hidden md:block absolute ml-auto right-0 left-0 -top-11 w-[480px] h-[480px] rounded-full bg-lightgrayColor z-0"></div>

            {/* Layer 2 - Image */}
            <div className="relative rounded-md overflow-hidden z-10 md:mb-16">
              <Image
                width={300}
                height={250}
                src="/images/interior-new/why-choose-banner.jpg"
                alt="Interior Design"
                className="w-full h-full object-cover max-w-xl"
              />

              {/* Layer 1 - Play Arrow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="flex items-center justify-center">
                  {/* <PlayCircle className="text-white w-20 h-20 font-redhatRegular stroke-1" /> */}
                </button>
              </div>
            </div>
          </div>
          {/* For Mobile Button */}
          <Link
            href={'/hotel-furniture/howitwork'}
            target="_blank"
            className="block md:hidden mt-0 max-w-60 mx-auto text-center px-8 font-redhatMedium py-3 tracking-wide bg-primaryBg text-white rounded-full hover:bg-primary800 transition-all mb-5"
          >
            How We Work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
