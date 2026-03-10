import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsImage from '@/components/common/WsImage';

interface HomeFurnishingProps {
  data?: {
    component?: string;
    title?: string;
    subtitle?: string;
    href?: string;
  };
}

export const homeFurnishingData = [
  {
    title: 'Sofa Covers',
    url: '/sofa-covers',
    image: {
      src: 'data/sofa-covers/trinity/latte-beige-cashew-white/1.jpg',
      alt: 'Online Home Furnishing Sofa Covers',
    },
    price: 'From ₹ 699',
  },
  {
    title: 'Chair Covers',
    url: '/chair-covers',
    image: {
      src: 'data/union-service/cassia/Updated-images/looks/new-images/35.jpg',
      alt: 'Online Home Furnishing Chair Covers',
    },
    price: 'From ₹ 249',
  },
  {
    title: 'Cushion Covers',
    url: '/cushion-covers',
    image: {
      src: 'data/home-decors/cushions/sunforest-velvet-printed-patch-cushion-cover/set-of-2/7.jpg',
      alt: 'Online Home Furnishing Cushion Covers',
    },
    price: 'From ₹ 199',
  },
  {
    title: 'Bed Sheets',
    url: '/bed-sheets',
    image: {
      src: 'data/teeth+Indus/new-products/shay-rosy-bloom-percale-bedsheet/updated/updated/updated/1.jpg',
      alt: 'Online Home Furnishing Bed Sheets',
    },
    price: 'From ₹ 385',
  },
  {
    title: 'Carpets & Rugs',
    url: '/rugs-and-carpets',
    image: {
      src: 'data/presto-bazaar/new-listing/presto-bazaar-beige-traditional-polyester-carpet-beige-6-x-4-feet/1.jpg',
      alt: 'Online Home Furnishing Carpets & Rugs',
    },
    price: 'From ₹ 558',
  },
  {
    title: 'Table Linen',
    url: '/table-linen',
    image: {
      src: 'data/BLANC9/26-12/Table+Runners/B9TR30/1.jpg',
      alt: 'Online Home Furnishing Table Linens',
    },
    price: 'From ₹ 287',
  },
  {
    title: 'Curtains',
    url: '/curtains',
    image: {
      src: 'data/wooden-street-curtains/new+curtains/bloom--floral-print1-piece-curtain-orange-7-feet/1.jpg',
      alt: 'Online Home Furnishing Curtains',
    },
    price: 'From ₹ 380',
  },
  {
    title: 'Sofa Throws',
    url: '/sofa-throws',
    image: {
      src: 'data/home-decors/sofa-throws/Sashaa/rust-soft-chenille-throw/updated/SW-1.jpg',
      alt: 'Online Home Furnishing Sofa Throws',
    },
    price: 'From ₹ 699',
  },
];

export const homeDecorData = [
  {
    image: {
      src: 'data/homeware/tableware/platters/gold-aluminum-3-leaf-decorative-platter/updated/ddm1.jpg',
      alt: 'Home Decor Online Tableware',
    },
    title: 'Tableware',
    url: '/tableware',
    price: 'From ₹116',
  },
  {
    image: {
      src: 'data/homeware/tableware/teapots/royal-crown-blue-ceramic-tea-pot-with-cup-set-of-2/updated/V-1.jpg',
      alt: 'Home Decor Online Teapots',
    },
    title: 'Teapots',
    url: '/teapots',
    price: 'From ₹499',
  },
  {
    image: {
      src: 'data/international-trade-linkers/laurel-table-organiser/1.jpg',
      alt: 'Home Decor Online  Cutlery Holder',
    },
    title: 'Cutlery Holder',
    url: '/cutlery-holders',
    price: 'From ₹519',
  },
  {
    image: {
      src: 'data/freakway/blue-and-yellow-moraccan-hand-painted-premium-ceramic-dinner-set-set-of-12/updated/1.jpg',
      alt: 'Home Decor Online Dinner Sets',
    },
    title: 'Dinner Sets',
    url: '/dinner-sets',
    price: 'From ₹795',
  },
  {
    image: {
      src: 'data/homeware/tableware/cups-n-saucers/white-matt-with-black-kulhad-set-of-4/updated/V-1.jpg',
      alt: 'Home Decor Online Glassware',
    },
    title: 'Glassware',
    url: '/glassware',
    price: 'From ₹177',
  },
  {
    image: {
      src: 'data/unravel/white-matte-finish-leaf-shape-serving-platter/1.jpg',
      alt: 'Home Decor Online  Platters',
    },
    title: 'Platters',
    url: '/platters',
    price: 'From ₹589',
  },
  {
    image: {
      src: 'data/acn-quote/madrid-multistorage-tray/1.jpg',
      alt: 'Home Decor Online Serving Trays',
    },
    title: 'Serving Trays',
    url: '/serving-trays',
    price: 'From ₹323',
  },
  {
    image: {
      src: 'data/homeware/tableware/ExclusiveLane/royal-garnishees-old-fashioned-ceramic-salt-and-pepper-shaker-set-with-tray/1.jpg',
      alt: 'Home Decor Online  Salt & Pepper Shakers',
    },
    title: 'Salt & Pepper Shakers',
    url: '/salt-pepper-shakers',
    price: 'From ₹329',
  },
];

const HomeFurnishing: React.FC<HomeFurnishingProps> = ({ data }) => {
  const isHomeFurnishing = data?.component === 'home-furnishing';
  const categoryMap = isHomeFurnishing ? homeFurnishingData : homeDecorData;
  const href = data?.href || '/home-furnishing';
  const bgColor = isHomeFurnishing ? '#fff5f0' : '#f5faff';

  return (
    <section className={styles.furnishsection} style={{ background: bgColor }}>
      <div className="home-container-1600">
        <div className="wdRow">
          <div className="wdCol-lg-12">
            <div className={styles.furnishheading}>
              <div className={styles.furnishheadingleft}>
                <div className={styles.headingNew}>{data?.title}</div>
                <p>{data?.subtitle}</p>
              </div>
              <Link href={href} className="view-all-btn">
                View All
                <WsStaticImage
                  src={'/images/categories/view-all-link-arrow.svg'}
                  alt="media"
                  width={17}
                  height={17}
                  quality={75}
                  // loading="lazy"
                />
              </Link>
            </div>
          </div>
          {categoryMap.map((category, index) => (
            <div
              key={index}
              className={`${styles['col-px']} wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-12`}
            >
              <Link href={category.url} className={styles.furnishcard}>
                <figure>
                  <WsImage
                    src={category.image.src}
                    alt={category.image.alt}
                    width={418}
                    height={363}
                    quality={100}
                    // loading="lazy"
                  />
                </figure>
                <p className={styles.furnishtext}>
                  <span className={styles.furnishname}>{category.title}</span>
                  <span>{category.price}</span>
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFurnishing;
