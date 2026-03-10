import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import { capitalize } from '@/utils/common';
import WsImage from '@/components/common/WsImage';

interface TopSellingProps {
  data: any;
}

// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const TopSellingMobile: React.FC<TopSellingProps> = ({ data }) => {
  return (
    <section className={styles.arrivalsection}>
      <div className={styles.arrivalinner}>
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.arrivalheading}>
              <div className={styles['title']}>{capitalize(data.title)}</div>
              <p className={styles['subtitle']}>
                {data.subtitle ?? 'These Sell Like Hot Cakes'}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.arrivalcontent}>
          {data?.items?.map((popsofa: any, index: any) => {
            return (
              <Link
                href={popsofa.url}
                className={styles.arrivalcard}
                key={index}
              >
                <figure>
                  <WsImage
                    src={`${popsofa.image.replaceAll('image/', '')}`}
                    alt={popsofa.altText}
                    title={popsofa.name}
                    width={500}
                    height={500}
                    // loading="lazy"
                    quality={100}
                    sizes="100vw"
                    customerLoader={false}
                  />
                </figure>
                <div className={styles.arrivaltext}>
                  <p className={styles['name']}>{popsofa.name}</p>
                  <p className={styles['price']}>
                    {popsofa.price}{' '}
                    <del className={styles.offprice}>{popsofa.offPrice}</del>
                    <span className={styles.discountoff}>
                      {' '}
                      {popsofa.discount}
                    </span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TopSellingMobile;
