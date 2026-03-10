import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface PopularCategoryProps {
  // data: React.ReactNode[];
}
const PopularCategory: React.FC<PopularCategoryProps> = () => {
  //const dispatch = useDispatch<AppDispatch>();
  // const showSidebar = () => {
  //   dispatch(showMenu());
  // };
  const categories = [
    [
      {
        name: 'Sofa Sets',
        imageSrc: '/images/home-new1/icon1.jpg',
        url: '/sofa-sets',
      },
      {
        name: 'Beds',
        imageSrc: '/images/home-new1/icon2.jpg',
        url: '/beds',
      },
      {
        name: 'Sofa Cum Beds',
        imageSrc: '/images/home-new1/icon4.jpg',
        url: '/sofa-cum-beds',
      },
      {
        name: 'TV Units',
        imageSrc: '/images/home-new1/icon10.jpg',
        url: '/tv-units',
      },
      {
        name: 'Dining',
        imageSrc: '/images/home-new1/icon3.jpg',
        url: '/dining-table-sets',
      },
      {
        name: 'Study Tables',
        imageSrc: '/images/home-new1/icon6.jpg',
        url: '/study-tables',
      },
      {
        name: 'Office Chairs',
        imageSrc: '/images/study-room/icon7.jpg',
        url: '/office-chairs',
      },
      {
        name: 'Cabinet & Sideboards',
        imageSrc: '/images/storage-furniture/icon5.jpg',
        url: '/cabinet-sideboards',
      },
    ],
    [
      {
        name: 'Dressing Tables',
        imageSrc: '/images/bedroom/icon10.jpg',
        url: '/dressing-tables',
      },
      {
        name: 'Wardrobes',
        imageSrc: '/images/bedroom/icon3.jpg',
        url: '/wardrobes',
      },
      {
        name: 'Coffee Tables',
        imageSrc: '/images/home-new1/icon8.jpg',
        url: '/coffee-tables',
      },
      {
        name: 'Book Shelves',
        imageSrc: '/images/home-new1/icon7.jpg',
        url: '/bookshelves',
      },
      {
        name: 'Home Decor',
        imageSrc: '/images/home-new1/icon11.jpg',
        url: '/home-decors',
      },
      {
        name: 'Lightings',
        imageSrc: '/images/home-new1/icon12.jpg',
        url: '/lamps-and-lighting',
      },
      {
        name: 'Home Furnishing',
        imageSrc: '/images/home-new1/icon9.jpg',
        url: '/home-furnishing',
      },
      {
        name: 'Mattress',
        imageSrc: '/images/penguin/icon1.png',
        url: '/mattress-online',
      },
    ],
  ];

  return (
    <section className='pb-5 pt-6 border-t border-t-secondary200 bg-white'>
      <div className="container mx-auto">
        <div className='text-center mb-9'>
          <h2 className='font-pangrammedium text-secondarytext text-font19 tracking-wide'>Browse Popular Categories</h2>
        </div>
        <div className='pb-2 overflow-auto whitespace-nowrap -mr-3'>
          {categories.map((row: any, inx: any) => (
            <div className='grid grid-flow-col gap-x-3 gap-y-3 min-w-[250px]' key={inx}>
              {row.map((item: any, inx: any) => (
                <CustomLink
                  href={item.url}
                  className='inline-block w-24 text-center whitespace-normal mb-2'
                  key={inx}
                >
                  <WsStaticImage
                    src={item.imageSrc}
                    alt={`${item.name} Popular by WoodenStreet`}
                    width={192}
                    height={163}
                    quality={75}
                    className='w-auto h-auto mb-2'
                  />
                  <p className='font-redhatRegular text-xs tracking-wide text-secondarytext'>{item.name}</p>
                </CustomLink>
              ))}
            </div>
          ))}
        </div>

        <div className='text-center'>
          <CustomLink href='/'
            className="btn view-more-white-btn font-pangramregular"
          // onClick={(e) => {
          //   e.preventDefault();
          //   showSidebar();
          // }}
          >
            View More Categories
            <WsStaticImage
              src={'/images/home-new1/ArrowRight.svg'}
              alt="ArrowRight"
              width={24}
              height={20}
              className={'lazy-loading'}
            />
          </CustomLink>
        </div>
      </div>
    </section>
  );
};

export default PopularCategory;
