// StoresGallery.tsx

import React from 'react';
import styles from './style.module.scss';
import dynamic from 'next/dynamic';
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const StoresGallery: React.FC = () => {
  const images = {
    leftGrid: [
      {
        href: '/images/product-detail-new/store1.jpg?v=1',
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store1.jpg?v=1',
        alt: 'Experience Stores',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/store2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store2.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store3.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store4.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store5.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store6.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store7.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store7.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store8.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store8.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store9.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store9.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store10.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store10.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store11.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store11.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store12.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store12.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store13.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store13.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store14.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store14.jpg?v=1',
        alt: 'Experience Stores',
      },
      {
        href: '/images/product-detail-new/store15.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/store15.jpg?v=1',
        alt: 'Experience Stores',
      },
    ],
  };

  return (
    <>
      <p className={styles['heading-product']}>
        We’ve <span>100+ Experience Stores PAN India </span>&amp; are counting
        more!
      </p>
      <ImageGrid images={images} />
    </>
  );
};

export default StoresGallery;
