import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface TopPicksProps {
  // data: React.ReactNode[];
}

const TopPicks: React.FC<TopPicksProps> = () => {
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
    // {
    //   href: '/office-chairs',
    //   imgSrc: '/images/study-room/icon7.jpg',
    //   altText: 'Wooden Office chairs',
    //   categoryName: 'Office Chairs',
    // },
    // {
    //   href: '/cabinet-sideboards',
    //   imgSrc: '/images/storage-furniture/icon5.jpg',
    //   altText: 'Cabinet & Sideboard',
    //   categoryName: 'Cabinet & Sideboards',
    // },
    // {
    //   href: '/dressing-tables',
    //   imgSrc: '/images/bedroom/icon10.jpg',
    //   altText: 'Dressing Tables',
    //   categoryName: 'Dressing Tables',
    // },
    // {
    //   href: '/wardrobes',
    //   imgSrc: '/images/bedroom/icon3.jpg',
    //   categoryName: 'Wardrobes',
    //   altText: 'Wardrobes',
    // },
    {
      href: '/shoe-racks',
      imgSrc: '/images/home-new1/icon13.jpg',
      altText: 'Wooden Shoe Racks',
      categoryName: 'Shoe Racks',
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
      categoryName: 'Home Furnishing',
    },
    {
      href: '/lamps-and-lighting',
      imgSrc: '/images/home-new1/icon12.jpg',
      altText: 'Lamp Lights Online in India',
      categoryName: 'Lamps & Lightings',
    },
  ];

  // const customLoader = ({ src }: { src: string }) => {
  //     return `${src}`;
  // };

  return (
    <section className='toppickssection pt-10'>
      <div className="container-1200 mx-auto">
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className='toppicksheading mb-10 text-center'>
              <h2 className='font-pangrammedium text-font24 m-0 text-secondarytext tracking-wide'>
                Let us Help you Explore your Favourite Furniture Category!
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-2 justify-center" >
          {categoryData.map((category, index) => (
            <CustomLink
              href={category.href}
              className='inline-block text-center mb-6 group'
              key={index}
            >

              <WsStaticImage
                src={category.imgSrc}
                alt={category.altText}
                title={category.categoryName}
                width={192}
                height={163}
                quality={75}
                className='mx-auto mb-3 w-auto h-auto'
              />
              <div className={styles.toppickstext}>
                <p className='text-font15 text-secondarytext font-pangrammedium transition-all tracking-wide group-hover:text-primaryBg'>
                  {category.categoryName}
                </p>
              </div>
            </CustomLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopPicks;
