import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';

const categories = {
  title: 'Top Picks For You',
  description: 'Impressive Collection for your Dream Home',
  items: [
    {
      title: 'Sofa Sets',
      href: '/sofa-sets',
      image: '/images/home-new1/icon1.jpg',
      alt: 'Wooden Sofa Set Furniture',
    },
    {
      title: 'Beds',
      href: '/beds',
      image: '/images/home-new1/icon2.jpg',
      alt: 'Wooden Bed Furniture',
    },
    {
      title: 'Dining Table Sets',
      href: '/dining-table-sets',
      image: '/images/home-new1/icon3.jpg',
      alt: 'Wooden Dining Furniture',
    },
    {
      title: 'Sofa Cum Beds',
      href: '/sofa-cum-beds',
      image: '/images/home-new1/icon4.jpg',
      alt: 'Wooden Sofa Come Bed Furniture',
    },
    {
      title: 'TV Units',
      href: '/tv-units',
      image: '/images/home-new1/icon10.jpg',
      alt: 'Wooden Tv Unit Furniture',
    },
    {
      title: 'Book Shelves',
      href: '/bookshelves',
      image: '/images/home-new1/icon7.jpg',
      alt: 'Wooden Bookshelf Furniture Online',
    },
    {
      title: 'Coffee Tables',
      href: '/coffee-tables',
      image: '/images/home-new1/icon8.jpg',
      alt: 'Buy Coffee Table for Home | Wooden Coffee Table Furniture',
    },
    {
      title: 'Study Tables',
      href: '/study-tables',
      image: '/images/home-new1/icon6.jpg',
      alt: 'Wooden Study Table Furniture',
    },
    {
      title: 'Home Decor',
      href: '/home-decors',
      image: '/images/home-new1/icon11.jpg',
      alt: 'Home Decor Items',
    },
    {
      title: 'Home Furnishing',
      href: '/home-furnishing',
      image: '/images/home-new1/icon9.jpg',
      alt: 'Home Furnishing Items',
    },
    {
      title: 'Lamps & Lightings',
      href: '/lamps-and-lighting',
      image: '/images/home-new1/icon12.jpg',
      alt: 'Lamp Lights Online in India',
    },
    {
      title: 'Sale',
      href: '/furniture-sale',
      image: '/images/home-new1/icon5.jpg',
      alt: 'Furniture Sale Online in India',
    },
  ],
};

export default function TopPicks() {
  return (
    <div className="container-fluid px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-4">
        {categories.title}
      </h2>
      <p className="text-center text-gray-600 mb-6">{categories.description}</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 place-items-center">
        {categories.items.map((category, index) => (
          <div key={index} className="text-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-2 border-gray-300">
              <WsStaticImage
                src={category.image}
                alt={category.alt}
                width={128}
                height={128}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-2 text-xs sm:text-sm font-medium text-gray-700">
              {category.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
