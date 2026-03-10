import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface StoresOffProps {
  // data: React.ReactNode[];
}

const StoresOff: React.FC<StoresOffProps> = () => {
  const banner = {
    imgSrc: '/images/store/store-strip.jpg',
    alt: 'furniture',
  };
  return (
    <>
      {/* cust-banner */}
      <section className={styles['stores-off-section']}>
        <div className="container mx-auto">
          <div className={`${styles['expe-off-mobile']}`}>
            <WsStaticImage
              src={banner.imgSrc}
              quality={75}
              height={428}
              width={1000}
              alt={banner.alt}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default StoresOff;
