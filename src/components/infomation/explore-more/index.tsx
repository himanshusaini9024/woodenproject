import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ExploreMoreProps {
  items: any;
}
const ExploreMore: React.FC<ExploreMoreProps> = ({ items }) => {
  return (
    <>
      <div className={`container-fluid ${styles['explore-more-section']}`}>
        <p className={styles.heading}>{items?.title}</p>
        <div className={styles.flexGrid}>
          <div className={styles.leftGrid}>
            <Link
              href={items?.items[0]?.href}
              style={{ position: 'relative', display: 'block' }}
            >
              <WsStaticImage
                quality={100}
                src={items?.items[0].image}
                alt={items?.items[0].alt}
                // loading="lazy"
                sizes="100vw"
                fill={true}
                style={{ width: '100%' }}
              />
            </Link>
          </div>
          <div className={styles.rightGrid}>
            {Array.isArray(items?.items) &&
              items?.items?.slice(1)?.map((collection: any, index: number) => (
                <Link
                  href={collection.href}
                  className={styles.shopsofasizecard}
                  key={index}
                >
                  <figure>
                    <WsStaticImage
                      quality={100}
                      src={collection?.image}
                      alt={collection.alt}
                      width={500}
                      height={500}
                      // loading="lazy"
                      sizes="100vw"
                    />
                  </figure>
                  <p className={styles.name}>{collection.title}</p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ExploreMore;
