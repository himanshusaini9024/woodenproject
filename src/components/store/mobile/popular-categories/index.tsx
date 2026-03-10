import React from 'react';
import styles from './style.module.scss';
import { useDispatch } from 'react-redux';
import { showMenu } from '@/store/features/mobileMenuSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface PopularCategoriesProps {
  // data: React.ReactNode[];
}
const PopularCategories: React.FC<PopularCategoriesProps> = () => {
  const dispatch = useDispatch();
  const topPicks = [
    [
      {
        href: '/sofa-sets',
        imageSrc: '/images/home-new1/icon1.jpg',
        name: 'Sofa Sets',
      },
      {
        href: '/beds',
        imageSrc: '/images/home-new1/icon2.jpg',
        name: 'Beds',
      },
      {
        href: '/dining-table-sets',
        imageSrc: '/images/home-new1/icon3.jpg',
        name: 'Dining Table Sets',
      },
      {
        href: '/sofa-cum-beds',
        imageSrc: '/images/home-new1/icon4.jpg',
        name: 'Sofa Cum Beds',
      },
      {
        href: '/tv-units',
        imageSrc: '/images/home-new1/icon10.jpg',
        name: 'TV Units',
      },
      {
        href: '/bookshelves',
        imageSrc: '/images/home-new1/icon7.jpg',
        name: 'Book Selves',
      },
    ],
    [
      {
        href: '/coffee-tables',
        imageSrc: '/images/home-new1/icon8.jpg',
        name: 'Coffee Tables',
      },
      {
        href: '/study-tables',
        imageSrc: '/images/home-new1/icon6.jpg',
        name: 'Study Tables',
      },
      {
        href: '/home-decors',
        imageSrc: '/images/home-new1/icon11.jpg',
        name: 'Home Decor',
      },
      {
        href: '/home-furnishing',
        imageSrc: '/images/home-new1/icon9.jpg',
        name: 'Home Furnishing',
      },
      {
        href: '/lamps-and-lighting',
        imageSrc: '/images/home-new1/icon12.jpg',
        name: 'Lamps & Lightings',
      },
      {
        href: '/furniture-sale',
        imageSrc: '/images/home-new1/icon5.jpg',
        name: 'Sale',
      },
    ],
  ];

  return (
    <section className={styles['top-picks-section']}>
      <div className={styles['top-picks-inner']}>
        <div className="wdRow">
          <div className="wdCol-12">
            <div className={styles['heading']}>
              <h2>Top Picks For You</h2>
              <p>Impressive Collection For Your Dream Home</p>
            </div>
          </div>
        </div>

        <div className={styles['top-picks-content']}>
          {topPicks.map((category, i) => {
            return (
              <div className={styles['top-picks-box']} key={i}>
                {category.map((category, i) => {
                  return (
                    <CustomLink
                      href={category.href}
                      className={styles['top-pickshe-card']}
                      key={i}
                    >
                      <div className={styles['top-picks-img']}>
                        <WsStaticImage
                          src={category.imageSrc}
                          alt={`${category.name} Popular by WoodenStreet`}
                          width={192}
                          height={163}
                          //loading="eager"
                          priority
                          quality={75}
                        />
                      </div>
                      <p className={styles['category-name']}>{category.name}</p>
                    </CustomLink>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className={styles['top-picks-view']}>
          <a
            className="btn view-more-white-btn"
            onClick={(e) => {
              e.preventDefault(), dispatch(showMenu());
            }}
          >
            {' '}
            View More Categories
            <WsStaticImage
              src={'/images/home-new1/ArrowRight.svg'}
              alt="ArrowRight"
              width={24}
              height={20}
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
