// ExhibitionGallery.tsx

import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss'; // Import module CSS
const ImageGrid = dynamic(() => import('./image-grid'), { ssr: false });

const ExhibitionGallery: React.FC = () => {
  const images = {
    leftGrid: [
      {
        href: '/images/product-detail-new/exhibition1.jpg?v=1',
        class: 'left-grid',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition1.jpg?v=1',
        alt: 'Exhibition',
        moreText: 'View More',
      },
    ],
    rightGrid: [
      {
        href: '/images/product-detail-new/exhibition2.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition2.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition5.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition5.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition3.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition3.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition6.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition6.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition4.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition4.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition7.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition7.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition8.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition8.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition9.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition9.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition10.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition10.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition11.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition11.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition12.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition12.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition13.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition13.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition14.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition14.jpg?v=1',
        alt: 'Exhibition',
      },
      {
        href: '/images/product-detail-new/exhibition15.jpg?v=1',
        dataFancyboxTrigger: 'preview',
        dataFancybox: 'wsgallery',
        src: '/images/product-detail-new/exhibition15.jpg?v=1',
        alt: 'Exhibition',
      },
    ],
  };

  return (
    <>
      <p className={styles['heading-product']}>
        A glimpse of our exhibitions &amp; events, where innovative designs
        redefine shopping experiences.
      </p>
      <ImageGrid images={images} />
    </>
  );
};

export default ExhibitionGallery;
