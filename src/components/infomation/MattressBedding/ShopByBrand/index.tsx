import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

const ShopByBrand: React.FC = () => {
  const title = 'Shop by Brand';
  const subtitle =
    'Buy from India’s top Mattress Brands to Enjoy Your Purchase to the Fullest';
  const brands = [
    // {
    //   url: 'brands/duroflex',
    //   imgSrc: '/mattress-and-bedding/duroflex.webp',
    //   altText: 'Duroflex',
    // },
    // {
    //   url: 'brands/springfit',
    //   imgSrc: '/mattress-and-bedding/springfit.webp',
    //   altText: 'Spring Fit',
    // },
    // {
    //   url: 'brands/the-sleep-company',
    //   imgSrc: '/mattress-and-bedding/the-sleep-company.webp',
    //   altText: 'The Sleep Company',
    // },
    // {
    //   url: 'brands/wakeup-india',
    //   imgSrc: '	/mattress-and-bedding/wakeup-india.webp',
    //   altText: 'Wakeup',
    // },
    // {
    //   url: 'brands/flo',
    //   imgSrc: '/mattress-and-bedding/flo-mattress-logo.webp',
    //   altText: 'Flo',
    // },
    // {
    //   url: 'brands/getrest',
    //   imgSrc: '/mattress-and-bedding/get-rest-mattress.webp',
    //   altText: 'GetRest Mattress',
    // },
    {
      url: 'brands/penguin-sleep',
      imgSrc: '/mattress-and-bedding/penguin.webp',
      altText: 'Penguin',
    },
  ];
  const button = {
    url: 'mattress-online',
    text: 'View All Mattress',
  };

  return (
    <div className={`${styles.shopByBrand} container-fluid`}>
      <div className={styles.title}>
        <h2 className={styles.heading}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <div className={styles.brandSlider}>
        {brands.map((brand, index) => (
          <Link href={brand.url} key={index} aria-label={brand.altText}>
            <WsStaticImage
              src={brand.imgSrc}
              alt={brand.altText}
              width={150}
              height={80}
              className={styles.brandImage}
            />
          </Link>
        ))}
      </div>
      <div className={styles.centerBlock}>
        <Link href={button.url} className={styles.viewAllButton}>
          {button.text}
        </Link>
      </div>
    </div>
  );
};

export default ShopByBrand;
