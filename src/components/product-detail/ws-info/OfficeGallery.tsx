import React from 'react';
import styles from './style.module.scss'; // Import CSS module

import dynamic from 'next/dynamic';
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const OfficeGallery: React.FC = () => {
  const data = {
    leftGrid: [
      {
        href: '/images/product-detail-new/office1.jpg?v=1',
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office1.jpg?v=1',
        alt: 'Woodenstreet Office',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/office2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office2.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office3.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office9.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office9.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office5.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office6.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office7.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office7.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office8.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office8.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office4.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
      {
        href: '/images/product-detail-new/office10.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/office10.jpg?v=1',
        alt: 'Woodenstreet Office',
      },
    ],
  };

  return (
    <>
      <p className={styles['heading-product']}>
        We’re a team of <span>1200+</span> Passionate Individuals across{' '}
        <span>7 Offices.</span>
      </p>
      <ImageGrid images={data} />
    </>
  );
};

export default OfficeGallery;
