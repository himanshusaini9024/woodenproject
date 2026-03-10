import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import Image from 'next/image';

interface MattressBannerProps {}

const MattressBanner: React.FC<MattressBannerProps> = () => {
  const data = {
    href: 'mattress-online',
    ariaLabel: 'Mattress',
    imgSrc: 'images/matters/main-banner.jpg',
    mimage: 'images/matters/main-banner-m.jpg',
    altText: 'Mattress',
  };

  return (
    <div className={`${styles.mattressBanner} ${styles.containerFluid}`}>
      <Link href={data.href} aria-label={data.ariaLabel}>
        <picture className={styles.picture}>
          <Image
            src={'/images/matters/main-banner.jpg'}
            alt={data.altText}
            width={1920}
            height={1080}
          />
        </picture>
      </Link>
    </div>
  );
};

export default MattressBanner;
