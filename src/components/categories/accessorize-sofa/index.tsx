import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import formatCurrency from '@/utils/common';
import WsImage from '@/components/common/WsImage';

interface AccessorizeSofaProps {
  data: any;
}
const AccessorizeSofa: React.FC<AccessorizeSofaProps> = ({ data }) => {
  const getStartingFrom = (val: string) => {
    const priceRegex = /\b\d+(\.\d+)?\b/g;
    const price: any = val.match(priceRegex);
    return val.replace(price[0], formatCurrency(price[0]));
  };

  return (
    <>
      <section className={styles.exploresofasection}>
        <div className={styles.exploresofainner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.exploresofaheading}>
                <h2>{data?.title ?? ''}</h2>
                <p>{data?.subtitle ?? ''}</p>
              </div>
            </div>
          </div>
          <div className={styles.exploresofacontent}>
            <div className="wdRow wdRow-cols-2 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-5 ">
              {data?.items?.map((explsofa: any, index: number) => (
                <div className="wdCol" key={index}>
                  <Link href={explsofa.url} className={styles.exploresofacard}>
                    <div className={styles.exploresofaimg}>
                      <WsImage
                        src={explsofa.imgSrc}
                        // src={`${imageBaseUrl?.replaceAll('cache/', '')}${explsofa.imgSrc}`}
                        className="lazy loaded"
                        alt={explsofa.altText}
                        width={500}
                        height={500}
                        data-was-processed="true"
                      />
                    </div>
                    <div className={styles.exploresofatext}>
                      <h4>{explsofa.name}</h4>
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

export default AccessorizeSofa;
