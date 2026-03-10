import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SeatingEssentialProps {
  items: any;
}
const RecommendedBrandsMobile: React.FC<SeatingEssentialProps> = ({
  items,
}) => {
  return (
    <>
      <section className={styles.shopsofasizesection} style={items.style}>
        <div className="container-1600">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.shopsofasizeheading}>
                <p className={styles['title']}>{items.title}</p>
                <p className={styles['sub-title']}>{items?.description}</p>
              </div>
            </div>
          </div>
          <div className={styles.shopsofasizecontant}>
            <div
              className={`shop-sofa-size-slider ${styles['grid-container-4-col']}`}
            >
              {items?.items?.map((collection: any, index: number) => (
                <Link
                  href={collection.href}
                  className={styles.shopsofasizecard}
                  key={'recommended-brand-' + index}
                >
                  <div className={styles.shopsofasizeimg}>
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
                  </div>
                  <div className={styles.shopsofasizetext}>
                    <WsStaticImage
                      quality={100}
                      src={collection?.brandImage}
                      alt={collection.alt}
                      width={88}
                      height={50}
                      // loading="lazy"
                      sizes="100vw"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RecommendedBrandsMobile;
