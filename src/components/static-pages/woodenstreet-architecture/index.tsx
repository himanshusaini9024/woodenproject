import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const WoodenstreetArchitecture: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} ${styles.textCenter}`}>
          Woodenstreet featured in Architecture Update for "Spacing Saving
          Contraptions" in Indian E-commerce
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>Woodenstreet Architecture Update</h1>
        </div>
        <figure className={styles.textCenter}>
          <Image
            src="/images/static/story3.jpg"
            alt="Express Magazine"
            className={styles.articleImage}
            width={140}
            height={145}
            quality={75}
            // loading="lazy"
          />
        </figure>
      </section>
    </>
  );
};

export default WoodenstreetArchitecture;
