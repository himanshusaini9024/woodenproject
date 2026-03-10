import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ExploreMoreProps {
  items: any;
}
const ExploreMoreMobile: React.FC<ExploreMoreProps> = ({ items }) => {
  let href = items?.items[0]?.href;
  if (!href) href = items?.items[0]?.url ?? '#';
  return (
    <>
      <section className={styles.shopsofasizesection}>
        <div className={styles.shopsofasizeinner}>
          <div className="container-1240 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.shopsofasizeheading}>
                  <div className={styles['head-title']}>{items.title}</div>
                  <p className={styles['sub-title']}>{items?.description}</p>
                </div>
              </div>
            </div>
            <div className={styles.shopsofasizecontant}>
              <div className={styles['left-grid']}>
                <Link href={href}>
                  <figure>
                    <WsStaticImage
                      quality={100}
                      src={items?.items[0].image}
                      alt={items?.items[0].alt}
                      width={410}
                      height={340}
                      // loading="lazy"
                      sizes="100vw"
                    />
                  </figure>
                </Link>
              </div>
              <div
                className={`${styles.shopbox} ${styles['grid-container-4-col']}`}
              >
                {Array.isArray(items?.items) &&
                  items?.items
                    ?.slice(1)
                    ?.map((collection: any, index: number) => (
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

                        <p className={styles['col-name']}>{collection.title}</p>
                        {/* <p className={styles['price']}>
                          {collection.startingPrice}
                        </p> */}
                      </Link>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExploreMoreMobile;
