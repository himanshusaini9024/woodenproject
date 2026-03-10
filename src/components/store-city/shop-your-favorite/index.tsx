import React from 'react';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ShopYourFavoriteProps {
  // data: React.ReactNode[];
}

const ShopYourFavorite: React.FC<ShopYourFavoriteProps> = () => {
  const categoryData = [
    {
      href: '/sofa-sets',
      imgSrc: '/images/home-new1/icon1.jpg',
      altText: 'Wooden Sofa Set Furniture',
      categoryName: 'Sofa Sets',
    },
    {
      href: '/beds',
      imgSrc: '/images/home-new1/icon2.jpg',
      altText: 'Wooden Bed Furniture',
      categoryName: 'Beds',
    },
    {
      href: '/dining-table-sets',
      imgSrc: '/images/home-new1/icon3.jpg',
      altText: 'Wooden Dining Furniture',
      categoryName: 'Dining Table Sets',
    },
    {
      href: '/sofa-cum-beds',
      imgSrc: '/images/home-new1/icon4.jpg',
      altText: 'Wooden Sofa Come Bed Furniture',
      categoryName: 'Sofa Cum Beds',
    },
    {
      href: '/tv-units',
      imgSrc: '/images/home-new1/icon10.jpg',
      altText: 'Wooden Tv Unit Furniture',
      categoryName: 'TV Units',
    },
    {
      href: '/bookshelves',
      imgSrc: '/images/home-new1/icon7.jpg',
      altText: 'Wooden Bookshelf Furniture Online',
      categoryName: 'Book Shelves',
    },
    {
      href: '/coffee-tables',
      imgSrc: '/images/home-new1/icon8.jpg',
      altText: 'Buy Coffee Table for Home | Wooden Coffee Table Furniture',
      categoryName: 'Coffee Tables',
    },
    {
      href: '/study-tables',
      imgSrc: '/images/home-new1/icon6.jpg',
      altText: 'Wooden Study Table Furniture',
      categoryName: 'Study Tables',
    },
    {
      href: '/home-decors',
      imgSrc: '/images/home-new1/icon11.jpg',
      altText: 'Home Decor Items',
      categoryName: 'Home Decor',
    },
    {
      href: '/home-furnishing',
      imgSrc: '/images/home-new1/icon9.jpg',
      altText: 'Home Furnishing Items',
      categoryName: 'Furnishing',
    },
    {
      href: '/lamps-and-lighting',
      imgSrc: '/images/home-new1/icon12.jpg',
      altText: 'Lamp Lights Online in India',
      categoryName: 'Lightings',
    },
    {
      href: '/furniture-sale',
      imgSrc: '/images/home-new1/icon5.jpg',
      altText: 'Furniture Sale Online in India',
      categoryName: 'Sale',
    },
  ];

  // const customLoader = ({ src }: { src: string }) => {
  //     return `${src}`;
  // };

  return (
    <>
      <section className='py-8 md:py-14'>
        <div className="container-fluid">
          <div className='text-center mb-8 md:mb-10'>
            <p className='text-lg md:text-2xl font-redhatMedium text-secondarytext tracking-wide'>Choose Your Perfect Match</p>
            <p className='text-secondary600 text-sm font-redhatRegular tracking-wide'>Impressive Collection for Your Dream Home</p>
          </div>
          <div className="grid grid-rows-2 grid-flow-col auto-cols-[minmax(100px,160px)] gap-x-3 gap-y-6 md:flex md:justify-between md:gap-x-0 md:gap-y-0  md:flex-wrap md:align-top overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal -mr-3 md:mr-0 scrollbar-hide">
            {categoryData.map((category, index) => (

              <Link
                href={category.href} key={index}
                className=' group inline-block whitespace-normal w-auto md:w-[14%] md:mx-3 md:mb-8'
              >
                <WsStaticImage
                  src={category.imgSrc}
                  alt={category.altText}
                  title={category.categoryName}
                  width={192}
                  height={163}
                  quality={100}
                  className='w-auto h-auto mb-1 md:mb-3 mx-auto'
                />
                <p className='text-xs md:text-base font-redhatMedium text-secondarytext tracking-wide text-center group-hover:text-primaryBg transition-all'>
                  {category.categoryName}
                </p>
              </Link>

            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopYourFavorite;
