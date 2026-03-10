import WsStaticImage from '@/components/common/WsStaticImage';
import Link from 'next/link';
import React from 'react';

interface OurCityProps {
  // data: React.ReactNode[];
}

const OurCity: React.FC<OurCityProps> = () => {
  const ourCities = [
    {
      city: 'Bangalore',
      url: '/furniture-store-bangalore',
      count: '18 Stores',
      imgSrc: '/images/store/Bengaluru.svg',
      alt: 'Bangalore Furniture Store',
    },
    {
      city: 'Mumbai',
      url: '/furniture-store-mumbai',
      count: '11 Stores',
      imgSrc: '/images/store/mumbai.svg',
      alt: 'Mumbai Furniture Store',
    },
    {
      city: 'Hyderabad',
      url: '/furniture-store-hyderabad',
      count: '10 Stores',
      imgSrc: '/images/store/Hyderabad.svg',
      alt: 'Hyderabad Furniture Store',
    },
    {
      city: 'Chennai',
      url: '/furniture-store-chennai',
      count: '7 Stores',
      imgSrc: '/images/store/chennai.svg',
      alt: 'Chennai Furniture Store',
    },
    {
      city: 'Pune',
      url: '/furniture-store-pune',
      count: '7 Stores',
      imgSrc: '/images/store/pune.svg',
      alt: 'Pune Furniture Store',
    },
    {
      city: 'Delhi',
      url: '/furniture-store-delhi',
      count: '5 Stores',
      imgSrc: '/images/store/Delhi.png',
      alt: 'Delhi Furniture Store',
    },
    {
      city: 'Jaipur',
      url: '/furniture-store-jaipur',
      count: '4 Stores',
      imgSrc: '/images/store/jaipur.png',
      alt: 'Jaipur Furniture Store',
    },
    {
      city: 'Kolkata',
      url: '/furniture-store-kolkata',
      count: '4 Stores',
      imgSrc: '/images/store/Kolkata.png',
      alt: 'Kolkata Furniture Store',
    },
    {
      city: 'Noida',
      url: '/furniture-store-noida',
      count: '4 Stores',
      imgSrc: '/images/store/Noida.png',
      alt: 'Noida Furniture Store',
    },
    {
      city: 'Ahmedabad',
      url: '/furniture-store-ahmedabad',
      count: '3 Stores',
      imgSrc: '/images/store/Ahmedabad.png',
      alt: 'Ahmedabad Furniture Store',
    },
    {
      city: 'Gurgaon',
      url: '/furniture-store-gurgaon',
      count: '3 Stores',
      imgSrc: '/images/store/Gurugram.png',
      alt: 'Gurgaon Furniture Store',
    },
    {
      city: 'Udaipur',
      url: '/furniture-store-udaipur',
      count: '2 Stores',
      imgSrc: '/images/store/udaipur.png',
      alt: 'Udaipur Furniture Store',
    },
    {
      city: 'Goa',
      url: '/furniture-store-goa',
      count: '2 Stores',
      imgSrc: '/images/store/Goa.png',
      alt: 'Goa Furniture Store',
    },
    {
      city: 'Ghaziabad',
      url: '/furniture-store-ghaziabad',
      count: '2 Stores',
      imgSrc: '/images/store/ghaziabad.png',
      alt: 'Ghaziabad Furniture Store',
    },
    {
      city: 'Patna',
      url: '/furniture-store-patna',
      count: '2 Stores',
      imgSrc: '/images/store/PATNA.png',
      alt: 'Patna Furniture Store',
    },
    {
      city: 'Lucknow',
      url: '/furniture-store-lucknow',
      count: '2 Stores',
      imgSrc: '/images/store/Lucknow.png',
      alt: 'Lucknow Furniture Store',
    },
    {
      city: 'Indore',
      url: '/furniture-store-indore',
      count: '1 Stores',
      imgSrc: '/images/store/Indore.png',
      alt: 'Indore Furniture Store',
    },
    {
      city: 'Agartala',
      url: '/furniture-store-agartala',
      count: '1 Stores',
      imgSrc: '/images/store/Agartala.png',
      alt: 'Agartala Furniture Store',
    },
  ];

  return (
    <section className='bg-white py-7 md:py-14 text-center border-t border-secondary200'>
      <div className="container-fluid">
        <div className='text-center mb-7'>
          <p className='text-secondarytext text-xl md:text-2xl tracking-wide font-redhatMedium'>
            Spot Our Store in Your City
          </p>
          <p className='text-secondary600 text-sm font-redhatRegular tracking-wide'>
            Get Extra Upto ₹25,000* Instant Discount
          </p>
        </div>
        <ul className='grid grid-cols-[repeat(9,minmax(80px,145px))] md:grid-cols-9 gap-4 md:gap-3 overflow-auto md:overflow-hidden mb-5 md:mb-0'>
          {ourCities.map((city, i) => (
            <li key={i}>
              <Link className='text-center block group' href={city.url}>
                <WsStaticImage
                  src={city.imgSrc}
                  quality={75}
                  height={100}
                  width={100}
                  alt={city.alt}
                  className='mx-auto mb-1'
                />
                <p className='text-center text-sm md:text-base tracking-wide group-hover:text-primaryBg transition-all duration-150 text-secondarytext font-redhatRegular'>{city.city}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className='mt-4 md:mt-7'>
          <Link
            href="/offline-furniture-store"
            className="btn btn-primary hover:bg-primary700"
          >
            View All Stores
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurCity;
