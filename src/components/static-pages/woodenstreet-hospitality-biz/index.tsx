import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const WoodenstreetHospitalityBiz: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} ${styles.textCenter}`}>
          Woodenstreet's furniture featured in Hospitality Biz for{' '}
          <span className={styles.textOrange}>"Table art and decoration"</span>.
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>Woodenstreet Hospitality Biz</h1>
        </div>
        <figure className={styles.textCenter}>
          <Image
            src="/images/static/story4.jpg"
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

export default WoodenstreetHospitalityBiz;
