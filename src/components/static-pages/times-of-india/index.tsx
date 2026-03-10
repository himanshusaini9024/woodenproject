import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const TimesOfIndia: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} text-center`}>
          <a className={styles.textOrange}>www.woodenstreet.com</a> receives{' '}
          <strong>TIMES ENTREPRENEURS</strong> 2016 award by The{' '}
          <strong>Times Of India</strong>
        </div>
        <Image
          src="/images/static/times-enrepreneures-2016.jpg"
          alt="TIMES ENTREPRENEURS 2016"
          className={styles.image}
          width={960}
          height={492}
          quality={75}
          // loading="lazy"
        />
        <div className={styles.title}>27th February 2016</div>
        <p>
          To recap the impressive contribution of business leaders in 2015,
          Times Of India collaborated with UCCI to extend their wishes and
          gratitude to entrepreneurs in various categories such as Tourism,
          Engineering, Information Technology, Automobile, and CSR.
        </p>
        <p>
          The winners in each class have created a greater impact on society
          while being innovative game-changers, also developing their products
          and services with scalable business models.
        </p>
        <p>
          <a className={styles.textOrange}>www.woodenstreet.com</a> India’s 1st
          online custom furniture store, Co-founders Lokendra Ranawat and
          Virendra Ranawat were awarded the Times Entrepreneur 2016 title in the
          field of Information Technology for their contribution towards
          innovation. The jury was pleased to share the company’s focus on the
          niche, which has enabled the team to deliver a tremendous competitive
          advantage in the online furniture market.
        </p>
        <Image
          src="/images/static/times-enrepreneures1.jpg"
          alt="TIMES ENTREPRENEURS Award Ceremony"
          className={styles.image}
          width={960}
          height={375}
          quality={75}
          // loading="lazy"
        />
        <p>
          Special recognition Times Entrepreneur 2016 was also presented to
          leading business tycoons “Vedanta Resources” globally diversified
          Natural Resources Company and “LIC” Indian state-owned insurance group
          in their respective fields.
        </p>
        <p>
          To mark the importance of Entrepreneurship development in India,
          entities similar to the Times group should take up such initiatives.
          The primary concern to gather open discussions is to promote
          innovative thinking with different leadership styles to achieve
          personal excellence under a single umbrella.
        </p>
        <Image
          src="/images/static/times-enrepreneures2.jpg"
          alt="TIMES ENTREPRENEURS Panel"
          className={styles.image}
          width={960}
          height={221}
          quality={75}
          // loading="lazy"
        />
      </section>
    </>
  );
};

export default TimesOfIndia;
