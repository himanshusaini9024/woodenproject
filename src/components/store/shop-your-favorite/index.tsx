import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface ShopYourFavoriteProps {
  // data: React.ReactNode[];
}

const ShopYourFavorite: React.FC<ShopYourFavoriteProps> = () => {
  const shopYourFavJson = {
    title: 'Shop Your Favorite',
    subtitle: 'Impressive Collection for Your Dream Home',
    categoryData: [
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
        categoryName: 'Home Furnishing',
      },
      {
        href: '/lamps-and-lighting',
        imgSrc: '/images/home-new1/icon12.jpg',
        altText: 'Lamp Lights Online in India',
        categoryName: 'Lamps & Lightings',
      },
      {
        href: '/furniture-sale',
        imgSrc: '/images/home-new1/icon5.jpg',
        altText: 'Furniture Sale Online in India',
        categoryName: 'Sale',
      },
    ],
  };

  // const customLoader = ({ src }: { src: string }) => {
  //     return `${src}`;
  // };

  return (
    <>
      <section className={styles['shop-favorit-section']}>
        <div className={styles['shop-favorit-inner']}>
          <div className="container-fluid">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <div className={styles['sub-title']}>
                    {shopYourFavJson.title}
                  </div>
                  <p>{shopYourFavJson.subtitle}</p>
                </div>
              </div>
            </div>

            <div className={styles['shop-favorit-content']}>
              <div className="wdRow wdgx-2">
                {shopYourFavJson.categoryData.map((category, index) => (
                  <div
                    className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6"
                    key={index}
                  >
                    <CustomLink
                      href={category.href}
                      className={styles['shop-favorit-card']}
                    >
                      <div className={styles['shop-favorit-card-img']}>
                        <WsStaticImage
                          src={category.imgSrc}
                          alt={category.altText}
                          title={category.categoryName}
                          width={192}
                          height={163}
                          // loading="lazy"
                          quality={75}
                        />
                      </div>
                      <div className={styles['shop-favorit-card-text']}>
                        <p className={styles['categoryname']}>
                          {category.categoryName}
                        </p>
                      </div>
                    </CustomLink>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopYourFavorite;
