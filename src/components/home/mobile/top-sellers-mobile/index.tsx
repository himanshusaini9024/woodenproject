import React from 'react';
import styles from './style.module.scss';
// import Image from 'next/image';
import Link from 'next/link';
// import WsStaticImage from '@/components/common/WsStaticImage';
import formatCurrency from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';

interface TopSellersMobileProps {
  data: any;
}

const TopSellersMobile: React.FC<TopSellersMobileProps> = ({ data }) => {
  return (
    <>
      {' '}
      <section className={styles.sellermobilesection}>
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <p className={styles['title']}>{data?.title ?? ''}</p>
          </div>
        </div>
        <div className={styles.sellercontent}>
          {data?.items?.map((category: any, i: number) => {
            return (
              <div key={i}>
                {category.map((cat: any, index: number) => {
                  return (
                    <Link
                      href={cat.href}
                      className={styles.sellercard}
                      key={index}
                    >
                      <figure>
                        <WsStaticImage
                          // loading="lazy"
                          quality={75}
                          src={cat.imageSrc}
                          alt={cat.alt || 'poster'}
                          width={500}
                          height={500}
                          sizes="100vw"
                          key={`${cat.productName}-${index}`}
                        />
                      </figure>

                      <p className={styles.bestbtnimg}>{cat.saleStatus}</p>

                      <p className={styles.sellertext}>
                        <span className={styles.productname}>
                          {cat.productName}
                        </span>
                        <p className={styles['price-box']}>
                          {formatCurrency(
                            parseInt(cat.price.replaceAll(',', ''))
                          )}
                          <del className={styles.offprice}>
                            {' '}
                            {formatCurrency(
                              parseInt(cat.originalPrice.replaceAll(',', ''))
                            )}
                          </del>
                          <small className={styles.discountoff}>
                            {cat.discount}% OFF
                          </small>
                        </p>
                      </p>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default TopSellersMobile;
