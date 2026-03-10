import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

// interface Item {
//   title: string;
//   href: string;
//   ariaLabel: string;
//   imgSrc: string;
//   mimage: string;
//   altText: string;
// }

const MattressAndBedding: React.FC = () => {
  const data = {
    title: 'Mattress and Bedding',
    description: `<p class="more-content">
      A night of comfortable sleep is directly proportional to a comfortable <a href="mattress">mattress</a>.
      The plush, fluffiness, health benefits etc. factors are responsible for initiating a bed that is always snugly.
      With this, the bed can be inviting and attractive too, if it is quoted with stylish bedding like bed sheets and quilts.
      WoodenStreet has commenced a range of mattress and bedding that are truly worthwhile for a beautiful and dutiful bedroom.
      Swipe below to have a glance at the same!
    </p>`,
    items: [
      {
        title: 'Single Bed Mattress',
        href: 'single-bed-mattress-under-10000',
        ariaLabel: 'Single Bed Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Single Bed Mattress',
      },
      {
        title: 'Queen Size Mattress',
        href: 'queen-size-mattress-under-5000',
        ariaLabel: 'Queen Size Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Queen Size Mattress',
      },
      {
        title: 'King Size Mattress',
        href: 'king-size-mattress-under-10000',
        ariaLabel: 'King Size Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'King Size Mattress',
      },
      {
        title: 'Double Bed Mattress',
        href: 'double-bed-mattress-under-10000',
        ariaLabel: 'Double Bed Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Double Bed Mattress',
      },
      {
        title: 'Pillows',
        href: 'pillow-under-3000',
        ariaLabel: 'Pillows',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Pillows',
      },
      {
        title: 'Mattress Protectors',
        href: 'mattress-protectors',
        ariaLabel: 'Mattress Protectors',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Mattress Protectors',
      },
      {
        title: 'Mattress Toppers',
        href: 'mattress-toppers',
        ariaLabel: 'Mattress Toppers',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Mattress Toppers',
      },
      {
        title: 'Wedge Pillow',
        href: 'wedge-pillow',
        ariaLabel: 'Wedge Pillow',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Wedge Pillow',
      },
      {
        title: 'Folding Mattress',
        href: 'foldable-mattresses-under-15000',
        ariaLabel: 'Folding Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Folding Mattress',
      },
      {
        title: 'Baby Mattress',
        href: 'baby-mattress-under-3000',
        ariaLabel: 'Baby Mattress',
        imgSrc: 'images/matters/main-banner.jpg',
        mimage: 'images/matters/main-banner-m.jpg',
        altText: 'Baby Mattress',
      },
    ],
  };

  return (
    <div className={styles.mattressAndBedding}>
      <div className={styles.header}>
        <h2 className={styles.title}>{data.title}</h2>
        <div
          className={styles.description}
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>
      </div>
      <div className={styles.itemsGrid}>
        {data.items.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            aria-label={item.ariaLabel}
            className={styles.itemCard}
          >
            <WsStaticImage
              src={item.imgSrc}
              alt={item.altText}
              className={styles.image}
              height={600}
              width={600}
            />
            <p className={styles.itemTitle}>{item.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MattressAndBedding;
