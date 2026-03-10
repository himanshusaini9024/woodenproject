import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface NearestStoreProps {
  // data: React.ReactNode[];
}

const NearestStore: React.FC<NearestStoreProps> = () => {
  const postersData = [
    {
      href: 'bedroom-furniture',
      ariaLabel: 'Bedroom Furniture',
      imgSrc: '/mobile/images-m/category-new/ws-store.png',
      alt: 'Buy Bedroom Furniture Online in India',
      title: 'Beds Furniture Online',
    },
  ];

  return (
    <>
      <section className={styles['nearest-store-section']}>
        <div className={styles['nearest-inner']}>
          <div className={styles['nearest-content']}>
            <div className="wdRow">
              {postersData.map((poster, index) => (
                <div className="wdCol-lg-12" key={index}>
                  <Link
                    href={poster.href}
                    className={styles['nearest-card']}
                    aria-label={poster.ariaLabel}
                  >
                    <div className={styles['nearest-img']}>
                      <WsStaticImage
                        src={poster.imgSrc}
                        alt={poster.alt}
                        title={poster.title}
                        width={585}
                        height={508}
                        quality={75}
                        // loading="lazy"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NearestStore;
