import React from 'react';
import styles from './style.module.scss';
import CustomLink from '@/components/CustomLink';
import WsStaticImage from '@/components/common/WsStaticImage';

interface NearestStoreProps {
  // data: React.ReactNode[];
}

const NearestStore: React.FC<NearestStoreProps> = () => {
  const postersData = [
    {
      href: '/offline-furniture-store',
      ariaLabel: 'Visit Our Nearest Store',
      imgSrc: '/mobile/images-m/category-new/ws-store.png',
      alt: 'Buy Furniture Offline in India',
      title: 'Buy Furniture Offline',
    },
  ];

  return (
    <>
      <section className={styles['nearest-store-section']}>
        <div className={styles['nearest-store-inner']}>
          <div className={styles['nearest-store-content']}>
            <div className="wdRow">
              {postersData.map((poster, index) => (
                <div className="wdCol-lg-12" key={index}>
                  <CustomLink
                    href={poster.href}
                    className={styles['nearest-store-card']}
                    aria-label={poster.ariaLabel}
                  >
                    <div className={styles['nearest-store-img']}>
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
                  </CustomLink>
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
