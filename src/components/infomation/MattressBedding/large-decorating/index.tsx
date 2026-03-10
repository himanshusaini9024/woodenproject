import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import formatCurrency, { decodeHTMLEntities } from '@/utils/common';

interface LargeDecoratingProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const LargeDecorating: React.FC<LargeDecoratingProps> = ({ data }) => {
  const getStartingFrom = (val: string) => {
    const priceRegex = /\b\d+(\.\d+)?\b/g;
    const price: any = val.match(priceRegex);
    return price?.length > 0 && val.replace(price[0], formatCurrency(price[0]));
  };

  return (
    <>
      <section className={styles.exploresofasection}>
        <div className={styles.exploresofainner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.exploresofaheading}>
                <div className={styles['subtitle']}>
                  {decodeHTMLEntities(data?.title ?? '')}
                </div>
                <p>{decodeHTMLEntities(data?.subtitle ?? '')}</p>
              </div>
            </div>
          </div>
          <div className={styles.exploresofacontent}>
            <div className="wdRow wdRow-cols-2 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-5 ">
              {data?.items?.map((explsofa: any, index: number) => (
                <div className="wdCol" key={index}>
                  <Link href={explsofa.url} className={styles.exploresofacard}>
                    <div className={styles.exploresofaimg}>
                      <figure>
                        <Image
                          src={`${imageBaseUrl?.replaceAll('cache/', '')}${explsofa.imgSrc}`}
                          alt={explsofa.altText}
                          width={500}
                          height={500}
                          quality={100}
                          // loading="lazy"
                          sizes="100vw"
                        />
                      </figure>
                    </div>
                    <div className={styles.exploresofatext}>
                      <p className={styles['prices']}>
                        {decodeHTMLEntities(explsofa.name)}
                      </p>
                      <p>{getStartingFrom(explsofa.startingPrice)}</p>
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

export default LargeDecorating;
