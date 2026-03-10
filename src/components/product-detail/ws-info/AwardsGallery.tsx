// AwardsGallery.tsx

import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const AwardsGallery: React.FC = () => {
  const images = {
    leftGrid: [
      {
        href: '/images/product-detail-new/award1.jpg?v=1',
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award1.jpg?v=1',
        alt: 'Awards',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/award2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award2.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award3.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award4.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award5.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award6.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award7.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award7.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award8.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award8.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award10.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award10.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award11.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award11.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award12.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award12.jpg?v=1',
        alt: 'Awards',
      },
      {
        href: '/images/product-detail-new/award9.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/award9.jpg?v=1',
        alt: 'Awards',
      },
    ],
  };

  return (
    <>
      <p className={styles['heading-product']}>
        Explore where we’ve been recognized for excellent service &amp; design.
      </p>

      <ImageGrid images={images} />
    </>
  );
};

export default AwardsGallery;
