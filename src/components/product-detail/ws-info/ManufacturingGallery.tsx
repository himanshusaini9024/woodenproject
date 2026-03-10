// ManufacturingGallery.tsx

import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss'; // Import CSS module
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const ManufacturingGallery: React.FC = () => {
  const images = {
    leftGrid: [
      {
        // href: 'https://i.ytimg.com/vi_webp/9wRGoG6Hmho',
        href: 'https://www.youtube.com/watch?v=9wRGoG6Hmho',
        youtube: true,
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse9.jpg?v=1',
        alt: 'Logistics & Warehousing',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/warehouse2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse2.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse7.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse7.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse5.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse4.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse3.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse6.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse8.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse8.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse10.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse10.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse11.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse11.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse12.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse12.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse13.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse13.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
      {
        href: '/images/product-detail-new/warehouse14.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/warehouse14.jpg?v=1',
        alt: 'Logistics & Warehousing',
      },
    ],
  };

  // data.rightGrid = data.rightGrid.map((item) => ({
  //   ...item,
  //   href: `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${item.href}`,
  // }));
  return (
    <>
      <p className={styles['heading-product']}>
        Our <span>Manufacturing Hubs</span> are spread across{' '}
        <span>12 Lakh Sq Ft </span>in India.
      </p>

      <ImageGrid images={images} />
    </>
  );
};

export default ManufacturingGallery;
