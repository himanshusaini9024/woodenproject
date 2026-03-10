import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

import { capitalize } from 'lodash';

interface SeatingEssentialProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const SeatingEssential: React.FC<SeatingEssentialProps> = ({ data }) => {
  return (
    <>
      <section className={styles.shopsofasizesection}>
        <div className={styles.shopsofasizeinner}>
          <div className="container-1240 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.shopsofasizeheading}>
                  <div className={styles['head-title']}>
                    {capitalize(data.title)}
                  </div>
                  <p className={styles['sub-title']}>{data?.subtitle}</p>
                </div>
              </div>
            </div>
            <div className={styles.shopsofasizecontant}>
              <div className={styles.shopbox}>
                {data?.items?.map((collection: any, index: number) => (
                  <Link
                    href={collection.url}
                    className={styles.shopsofasizecard}
                    key={index}
                  >
                    <figure>
                      <Image
                        quality={100}
                        // src={
                        //   collection?.image?.includes('image/cache/')
                        //     ? `${imageBaseUrl}${collection?.image?.replaceAll('image/cache/', '')}`
                        //     : `${imageBaseUrl?.replaceAll('cache/', '')}${collection.imgSrc}`
                        // }
                        src={`${imageBaseUrl}${collection.image?.replaceAll('image/cache/', '')}`}
                        alt={collection.altText}
                        width={500}
                        height={500}
                        // loading="lazy"
                        sizes="100vw"
                      />
                    </figure>
                    <p className={styles['col-name']}>{collection.name}</p>
                    <p className={styles['price']}>
                      {collection.startingPrice}
                    </p>
                  </Link>
                ))}
              </div>
              <div className={styles.shopbox}>
                {Array.isArray(data?.items) &&
                  data?.items?.map((collection: any, index: number) => (
                    <Link
                      href={collection.url}
                      className={styles.shopsofasizecard}
                      key={index}
                    >
                      <figure>
                        <Image
                          quality={100}
                          src={
                            collection?.image?.includes('image/cache/')
                              ? `${imageBaseUrl}${collection?.image?.replaceAll('image/cache/', '')}`
                              : `${imageBaseUrl?.replaceAll('cache/', '')}${collection.imgSrc}`
                          }
                          alt={collection.altText}
                          width={500}
                          height={500}
                          // loading="lazy"
                          sizes="100vw"
                        />
                      </figure>

                      <p className={styles['col-name']}>{collection.name}</p>
                      <p className={styles['price']}>
                        {collection.startingPrice}
                      </p>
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

export default SeatingEssential;
