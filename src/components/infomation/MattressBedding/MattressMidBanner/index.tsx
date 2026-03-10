import Image from 'next/image';
import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

const MattressMidBanner = () => {
  // Static data array for images
  const banners = [
    {
      id: 1,
      imageUrl: '/mattress-and-bedding/mattress-banner2.webp',
      altText: 'Mattress Banner 1',
    },
    {
      id: 2,
      imageUrl: '/mattress-and-bedding/mattress-banner.webp',
      altText: 'Mattress Banner 2',
    },
  ];

  const bannersMobile = [
    {
      id: 1,
      imageUrl: '/images/matters/mattress-m2.jpg',
      altText: 'Mattress Banner 1',
    },
    {
      id: 2,
      imageUrl: '/images/matters/mattress-mobile.jpg',
      altText: 'Mattress Banner 2',
    },
  ];

  return (
    <>
      <div className={styles.desktopbanner}>
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={styles.mattressBanner}
            // style={{ margin: '20px 0' }}
          >
            <Link href={'/orthopedic-mattress'}>
              <WsStaticImage
                src={banner.imageUrl}
                alt={banner.altText}
                width={1830}
                height={653}
              />
            </Link>
          </div>
        ))}
      </div>
      <div className={styles.mobileBanner}>
        {bannersMobile.map((banner) => (
          <div
            key={banner.id}
            className={styles.mattressBanner}
            // style={{ margin: '20px 0' }}
          >
            <Link href={'/orthopedic-mattress'}>
              <Image
                src={banner.imageUrl}
                alt={banner.altText}
                width={430}
                height={593}
              />
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default MattressMidBanner;
