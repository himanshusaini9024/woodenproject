// Brands.tsx
import React from 'react';
import styles from './styles.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface BrandsProps {
  items: any;
}

const LovebleBrands: React.FC<BrandsProps> = ({ items }) => {
  return (
    <div
      className={`${styles['loveableBrands']} container-fluid`}
      style={{ borderBottom: '2px solid #f5f5f5' }}
    >
      <div className={styles['decorHeading']}>
        <p className={styles['title']}>{items.title}</p>
        <p className={styles['sub-title']}>{items?.description}</p>
      </div>
      <div className={styles['brand-flex']}>
        {items?.items?.map((collection: any, index: number) => (
          <Link href={collection.href} aria-label={collection.alt} key={index}>
            <WsStaticImage
              quality={100}
              src={collection?.image}
              alt={collection.alt}
              width={218}
              height={124}
              // loading="lazy"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LovebleBrands;
