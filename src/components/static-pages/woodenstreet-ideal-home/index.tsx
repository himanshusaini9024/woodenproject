import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const WoodenstreetIdealHome: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} ${styles.textCenter}`}>
          <span className={styles.textOrange}>WoodenStreet.com</span> featured
          in Ideal Home and Garden August 2016 Issue for exclusive custom-made
          furniture
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>Woodenstreet Ideal Home</h1>
        </div>
        <figure className={styles.textCenter}>
          <Image
            src="/images/static/story1.jpg"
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

export default WoodenstreetIdealHome;
