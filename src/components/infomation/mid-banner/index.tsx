import React from 'react';
import Image from 'next/image';
import styles from './style.module.scss';

interface MidBannerProps {
  midBannerData?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const MidBanner: React.FC<MidBannerProps> = ({ midBannerData }) => {
  const item = midBannerData?.items[0];

  return (
    <section className={styles.sofadiscountsection}>
      <div className={styles.discountinner}>
        <div className="container-fluid">
          <div className={styles.discountimg}>
            <Image
              src={`${imageBaseUrl?.replaceAll('cache/', '')}${item.imgSrc}`}
              alt={item.altText}
              width={'1600'}
              height={'142'}
              quality={75}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidBanner;
