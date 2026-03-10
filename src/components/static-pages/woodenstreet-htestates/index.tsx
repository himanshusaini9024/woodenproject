import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const WoodenstreetHtestates: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} ${styles.textCenter}`}>
          Woodenstreet.com covered by Hindustan Times for{' '}
          <span className={styles.textOrange}>Twist in the Tile Article</span>
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>Woodenstreet Hindustan Times</h1>
        </div>
        <figure className={styles.textCenter}>
          <Image
            src="/images/static/htestates.jpg"
            alt="Hospitality Biz"
            className={styles.articleImage}
            width={960}
            height={1500}
            quality={100}
            // loading="lazy"
          />
        </figure>
      </section>
    </>
  );
};

export default WoodenstreetHtestates;
