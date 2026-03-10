import React, { useState } from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import { useMediaQuery } from '@react-hook/media-query';
import WsImage from '@/components/common/WsImage';

interface EssentialFurnitureProps {
  data: any;
}

const EssentialFurniture: React.FC<EssentialFurnitureProps> = () => {
  const [activeTab, setActive] = useState(0);

  const isMobile = useMediaQuery('(max-width: 768px)');

  const data1 = {
    heading: 'Explore Essential Home Furniture',
    subheading: 'Design Your Home Decor, Your Way',
    categories: [
      {
        category: 'Top Categories',
        products: [
          {
            name: 'Sofa Sets',
            price: 'From ₹47,989',
            url: '/sofa-sets',
            image: {
              src: 'data/fabric-sofa/new-osbert-set/new-logo/1.jpg',
              alt: 'small home decor items online india',
            },
          },
          {
            name: 'Beds',
            price: 'From ₹7,199',
            url: '/beds',
            image: {
              src: 'data/bed-with-storage/adolph-bed-with-side-storage/revised/revised/honey/updated/honey/new-logo/1.jpg',
              alt: 'buy home decorative items for living room',
            },
          },
          {
            name: 'Dining Table Sets',
            price: 'From ₹32,989',
            url: '/dining-table-sets',
            image: {
              src: 'data/dining-set/6-seater/trish-advait-6-seater-dining-table-set-with-bench/updated/new-update/4.jpg',
              alt: 'room decoration items for home',
            },
          },
          {
            name: 'Lamps & Lightings',
            price: 'From ₹538',
            url: '/lamps-and-lighting',
            image: {
              src: 'data/China+Furniture/Light/31-10-2023/WS-CHF-SA-75777/Looks/3.jpg',
              alt: 'home decoration items shop near me',
            },
          },
          {
            name: 'Sofa Cum Beds',
            price: 'From ₹6,989',
            url: '/sofa-cum-beds',
            image: {
              src: 'data/sofa-beds/sereta-sofa-cum-bed/updated/honey/updated/new-logo/3.jpg',
              alt: 'buy room decor items india',
            },
          },
          {
            name: 'Coffee Tables',
            price: 'From ₹2,499',
            url: '/coffee-tables',
            image: {
              src: 'data/coffee-table/petlin-coffee-table-revised/revised/honey/revised/new-logo/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Wardrobes',
            price: 'From ₹7,499',
            url: '/wardrobes',
            image: {
              src: 'data/wardrobe/cambrey-double-door-wardrobe-with-mirror/revised/honey/updated/new-logo/1.jpg',
              alt: 'home decore for living room',
            },
          },
          {
            name: 'Home Temple',
            price: 'From ₹1,423',
            url: '/home-temple',
            image: {
              src: 'data/home-temple/emeric-home-temple/walnut-finish/new-logo/3-810x702.jpg',
              alt: 'cheap home decor products under 500',
            },
          },
        ],
      },
      {
        category: 'Living Room',
        products: [
          {
            name: '3 Seater Sofas',
            price: 'From ₹9,899',
            url: '/three-seater-sofas',
            image: {
              src: 'data/fabric-sofa/adrick-3-seater-sofa/product/Dark-olive-green/new-logo/1.jpg',
              alt: 'small home decor items online india',
            },
          },
          {
            name: 'L Shape Sofa',
            price: 'From ₹31,449',
            url: '/l-shaped-sofas',
            image: {
              src: 'data/fabric-sofa/oasis-l-shape-sectional-fabric-sofa-cotton-jade-ivory/new-logo/1.jpg',
              alt: 'buy home decorative items for living room',
            },
          },
          {
            name: 'Lounge Chairs',
            price: 'From ₹5,999',
            url: '/lounge-chairs',
            image: {
              src: 'data/lounge-chairs/Adoree-lounge-arm-chair-wanlut-finish/newwww/rose-vineyarrd/new-logo/1.jpg',
              alt: 'home decoration items shop near me',
            },
          },
          {
            name: 'Bookshelves',
            price: 'From ₹1,899',
            url: '/bookshelves',
            image: {
              src: 'data/book-shelves/cagney-bookshelf-revised/honey/updated/new-logo/1.jpg',
              alt: 'home decore for living room',
            },
          },
          {
            name: 'Coffee and Center Tables',
            price: 'From ₹2,499',
            url: '/coffee-tables',
            image: {
              src: 'data/coffee-table/vesta-coffee-table-revised/revised/Honey+Finish/Cream+Blossom/updated+new/new-logo/1.jpg',
              alt: 'buy room decor items india',
            },
          },
          {
            name: 'Tv Units',
            price: 'From ₹1,699',
            url: '/tv-units',
            image: {
              src: 'data/tv-units/melvina-tv-unit/revised/honey/updated/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Shoe Racks',
            price: 'From ₹1,750',
            url: '/shoe-racks',
            image: {
              src: 'data/Shoe-rack-mdf/louis-multi-storage-shoe-rack-exotic-teak-finish/updated/new+images/new-logo/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Side Tables',
            price: 'From ₹699',
            url: '/side-tables',
            image: {
              src: 'data/side-end-table-mdf/facile-square-side-end-table/exotic-frosty/updated/updated/new-logo/9.jpg',
              alt: 'cheap home decor products under 500',
            },
          },
        ],
      },
      {
        category: 'Bedroom',
        products: [
          {
            name: 'King Size Beds',
            price: 'From ₹11,300',
            url: '/king-size-beds',
            image: {
              src: 'data/bed-with-storage/brixton-sheesham-wood-bed-with-storage-drawers-king-size-honey-finish/new-logo/1.jpg',
              alt: 'small home decor items online india',
            },
          },
          {
            name: 'Queen Size Bed',
            price: 'From ₹10,999',
            url: '/queen-size-beds',
            image: {
              src: 'data/bed-with-storage/ferguson-bed-with-storage/queen/walnut/updated/new-logo/1.jpg',
              alt: 'buy home decorative items for living room',
            },
          },
          {
            name: 'Wardrobes',
            price: 'From ₹7,499',
            url: '/wardrobes',
            image: {
              src: 'data/wardrobe/cambrey-2-door-multi-utility-wardrobe/honey/updated/new-logo/1.jpg',
              alt: 'room decoration items for home',
            },
          },
          {
            name: 'Bed Side Table',
            price: 'From ₹2,326',
            url: '/bedside-tables',
            image: {
              src: 'data/bedside-tables/adolph-bedside-table/revised/walnut/updated/new-logo/1.jpg',
              alt: 'buy room decor items india',
            },
          },
          {
            name: 'Chest Of Drawers',
            price: 'From ₹3,499',
            url: '/chest-of-drawers',
            image: {
              src: 'data/chest-of-drawers-ws/jett-chest-of-drawers/revised/honey/updated/new-logo/1.jpg',
              alt: 'home decoration items shop near me',
            },
          },
          {
            name: 'Dressing Tables',
            price: 'From ₹1,899',
            url: '/dressing-tables',
            image: {
              src: 'data/dressing-tables-mdf/remy/exotic/updated/updated/new-logo/1.jpg',
              alt: 'home decore for living room',
            },
          },
          {
            name: 'Divan Beds',
            price: 'From ₹21,179',
            url: '/divan-beds',
            image: {
              src: 'data/divans/angelica-divan/revised/honey/updated/new-logo/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Mattress',
            price: 'From ₹4,785',
            url: '/mattress-online',
            image: {
              src: 'data/mattress/updated/ortho-memory-mattress/updated/single/6-inch/updated/bamboobliss1/revised/look-06-copy.jpg',
              alt: 'cheap home decor products under 500',
            },
          },
        ],
      },
      {
        category: 'Dining Room',
        products: [
          {
            name: '6 Seater Dining Table Sets',
            price: 'From ₹32,989',
            url: '/6-seater-dining-table-sets',
            image: {
              src: 'data/dining-set/6-seater/janet-6-seater-dining-set-revised/without-bench/with-cushion/honey/updated/updated/new-logo/new-logo/3.jpg',
              alt: 'small home decor items online india',
            },
          },
          {
            name: '4 Seater Dining Table Sets',
            price: 'From ₹13,799',
            url: '/4-seater-dining-table-sets',
            image: {
              src: 'data/dining-set/camden/4-seater/honey/new-logo/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Bar Cabinets',
            price: 'From ₹6,989',
            url: '/bar-cabinets',
            image: {
              src: 'data/bar-cabinets/auric-large-bar-cabinet-revised/honey/updated/new-logo/1.jpg',
              alt: 'home decoration items shop near me',
            },
          },
          {
            name: 'Benches',
            price: 'From ₹3,999',
            url: '/benches',
            image: {
              src: 'data/benches/diva-ashwood-upholstered-bench-honey-finish/1.jpg',
              alt: 'room decoration items for home',
            },
          },
          {
            name: 'Kitchen Cabinet',
            price: 'From ₹8,499',
            url: '/kitchen-cabinets',
            image: {
              src: 'data/kitchen-cabinet/marty-kitchen-cabinet/updated/exotic-teak-frosty-white-finish/1.jpg',
              alt: 'cheap home decor products under 500',
            },
          },
          {
            name: 'Dining Chairs',
            price: 'From ₹3,999',
            url: '/dining-chairs',
            image: {
              src: 'data/dining-chairs/adolph-dining-chairs-set-of-2-honey-finish/honey-finish/new-logo/1.jpg',
              alt: 'home decore for living room',
            },
          },
          {
            name: 'Kitchen Racks',
            price: 'From ₹1,804',
            url: '/kitchen-racks',
            image: {
              src: 'data/kitchen-rack/medha-solid-wood-kitchen-rack-teak-finish/new-images/new-logo/3.jpg',
              alt: 'buy room decor items india',
            },
          },
          {
            name: 'Dining Table',
            price: 'From ₹6,989',
            url: '/dining-tables',
            image: {
              src: 'data/dining-set/8-seater/janet-8-seater-dining-set/updated/honey-finish/updated/1.jpg',
              alt: 'buy home decorative items for living room',
            },
          },
        ],
      },
      {
        category: 'Study Room',
        products: [
          {
            name: 'Study Tables',
            price: 'From ₹1,399',
            url: '/study-tables',
            image: {
              src: 'data/study-table/adolph-study-table/resize/honey-finish/new-logo/1.jpg',
              alt: 'home decoration items shop near me',
            },
          },
          {
            name: 'Office Tables',
            price: 'From ₹8,699',
            url: '/office-tables',
            image: {
              src: 'data/office-table/elif-work-station-table-exotic-teak-finish/exotic-teak-finish/new-logo/1.jpg',
              alt: 'best home accessories online shopping',
            },
          },
          {
            name: 'Laptop Tables',
            price: 'From ₹499',
            url: '/laptop-tables',
            image: {
              src: 'data/laptop-tables/lance-laptop-table-revised/honey/updated/new-logo/1.jpg',
              alt: 'buy home decorative items for living room',
            },
          },
          {
            name: 'Wall Shelf',
            price: 'From ₹26,449',
            url: '/wall-shelves',
            image: {
              src: 'data/wall-shelves/sculpa-wall-shelf/updated/walnut-finish/new-logo/1.jpg',
              alt: 'room decoration items for home',
            },
          },
          {
            name: 'Office Chairs',
            price: 'From ₹3,999',
            url: '/office-chairs',
            image: {
              src: 'data/da-urban/veneto-brown-high-back-office-revolving-chair/updated/1.jpg',
              alt: 'home decore for living room',
            },
          },
          {
            name: 'File Cabinets',
            price: 'From ₹4,300',
            url: '/file-cabinets',
            image: {
              src: 'data/bookshelves-mdf/altus-bookshelf/altus-bookshelf-exotic-teak-frosty-white-finish/updated/new-logo/1.jpg',
              alt: 'buy room decor items india',
            },
          },
          {
            name: 'Study Chairs',
            price: 'From ₹3,999',
            url: '/study-chairs',
            image: {
              src: 'data/GREEN+SOUL/jupiter-go-high-back-evolutionary-ergonomic-office-chair-grey/GS-1.jpg',
              alt: 'room decoration items for home',
            },
          },
          {
            name: 'Kids Study Tables',
            price: 'From ₹3,705',
            url: '/kids-study-table',
            image: {
              src: 'data/boing+kids/timeless-study-table-yellow/BK-1.jpg',
              alt: 'cheap home decor products under 500',
            },
          },
        ],
      },
    ],
  };
  const setTab = (e: any, i: number) => {
    e.preventDefault();
    setActive(i);
  };
  return (
    <section className={styles.essentftursection}>
      <div className="home-container-1600">
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.essentfturheading}>
              <div className={styles.headingNew}>{data1?.heading}</div>
              <p>{data1?.subheading}</p>
            </div>
          </div>
        </div>
        <ul className={styles['tabs-nav']}>
          {data1.categories.map((item, i) => (
            <li
              key={'li' + i}
              className={`${styles['tabs-item']} ${i === activeTab && styles['active']}`}
            >
              <p
                className={`${styles['tabs-btn']}`}
                onClick={(e) => setTab(e, i)}
              >
                {item.category}
              </p>
            </li>
          ))}
        </ul>
        {isMobile ? (
          <>
            <div className={`${styles['row']}`}>
              {data1?.categories?.[activeTab]?.products &&
                [
                  data1.categories[activeTab].products.slice(0, 4),
                  data1.categories[activeTab].products.slice(4, 8),
                ].map((group, groupIndex) => (
                  <div className={`${styles['cardrow']}`} key={groupIndex}>
                    {group.map((product: any, index: number) => (
                      <div className={`${styles['col']}`} key={index}>
                        <Link
                          href={product.url}
                          className={styles.essentfturcard}
                        >
                          <figure>
                            <WsImage
                              customerLoader={true}
                              src={product.image.src}
                              alt={product.image.alt}
                              title={product.name}
                              // loading="lazy"
                              quality={75}
                              width={445}
                              height={425}
                              key={product.name + index}
                            />
                          </figure>
                          <p className={styles.essentfturtext}>
                            <span className={styles.productname}>
                              {product.name}
                            </span>
                            <span className={styles.price}>
                              {product.price}
                            </span>
                          </p>
                        </Link>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          </>
        ) : (
          <div className={`${styles['row']} wdRow wdgx-3`}>
            {data1?.categories?.[activeTab]?.products?.map(
              (product: any, index: number) => (
                <div
                  className={`${styles['col']} wdCol-lg-3 wdCol-md-3`}
                  key={index}
                >
                  <Link
                    // href={product.category}
                    href={product.url}
                    className={styles.essentfturcard}
                  >
                    <figure>
                      <WsImage
                        customerLoader={true}
                        src={product.image.src}
                        alt={product.image.alt}
                        title={product.name}
                        // loading="lazy"
                        quality={75}
                        width={445}
                        height={425}
                        key={product.name + index}
                      />
                    </figure>

                    <p className={styles.essentfturtext}>
                      <span className={styles.productname}>{product.name}</span>
                      <span className={styles.price}>{product.price}</span>
                      {/* <span>{product.priceRange.replace('Rs', '₹')}</p> */}
                    </p>
                  </Link>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default EssentialFurniture;
