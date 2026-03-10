// PackagingGallery.tsx

import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss'; // Import module CSS
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const PackagingGallery: React.FC = () => {
  const images = {
    leftGrid: [
      {
        href: '/images/product-detail-new/packaging1.jpg?v=1',
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging1.jpg?v=1',
        alt: 'Logistics & Warehousing',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/packaging2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging2.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/packaging3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging3.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/packaging5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging5.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/packaging4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging4.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/packaging6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/packaging6.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
    ],
  };

  return (
    <>
      <p className={styles['heading-product']}>
        We’ve<span> 30+ Distribution Centers</span> &amp;{' '}
        <span>350+ Delivery Centers</span> ensuring safe &amp; timely delivery.
      </p>
      <ImageGrid images={images} />
    </>
  );
};

export default PackagingGallery;
