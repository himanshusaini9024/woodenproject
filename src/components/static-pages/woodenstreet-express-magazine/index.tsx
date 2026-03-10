import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import CustomLink from '@/components/CustomLink';

const WoodenstreetExpressMagazine: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} ${styles.textCenter}`}>
          Woodenstreet featured in New Indian Express “The Sunday Magazine“ for
          offering custom made furniture across India.
          <CustomLink
            rel="nofollow"
            href="http://epaper.newindianexpress.com/974306/The-New-Sunday-Express-Magazine/23102016#page/11/1"
            target="_blank"
            className={styles.textOrange}
          >
            Read full cover at
          </CustomLink>
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>Woodenstreet Express Magazine</h1>
        </div>
        <figure className={styles.textCenter}>
          <Image
            src="/images/static/story2.jpg"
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

export default WoodenstreetExpressMagazine;
