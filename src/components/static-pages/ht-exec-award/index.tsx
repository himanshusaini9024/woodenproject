import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import Link from 'next/link';

const ExcellenceAward: React.FC = () => {
  return (
    <>
      <section className={`${styles.timesEnter} container`}>
        <div className={`${styles.cHeading} text-center`}>
          <a className={styles.textOrange}>www.woodenstreet.com</a> receives
          recognition at <strong>Excellence Award</strong> 2016 organized by{' '}
          <strong>Hindustan Times</strong>
        </div>
        <div className={styles.bigHeading}>
          <h1 className={styles.h1Heading}>
            Offline Furniture Experience Store
          </h1>
        </div>
        <figure className="text-center">
          <WsStaticImage
            src="/images/static/excellence-award.jpg"
            alt="Excellence Award 2016"
            className={styles.image}
            width={744}
            height={620}
            quality={75}
            // loading="lazy"
          />
        </figure>
        <div className={styles.title}>24th February 2016</div>
        <p>
          On 24th February, Hindustan Times organized the “Excellence Award
          2016” to mark the contribution of young entrepreneurs for their
          continuous support towards society.
          <br />
          The Award function's first highlight was to commemorate awarded
          entrepreneurs for taking their ventures to a peak of excellence.
        </p>
        <p>
          <Link href="/" className={styles.textOrange}>
            www.woodenstreet.com
          </Link>{' '}
          Co-Founder Lokendra Ranawat was presented the Excellence Award for his
          exceptional contribution to the building of an inclusive &amp;
          forward-looking society through persistent efforts in the field of
          Information Technology with India’s 1st online custom furniture store.
        </p>
        <p>
          The platform brought all the prodigious entrepreneurs to one place
          along with industry stalwarts like Mr. Amod Sharma - Director of Air
          India; Mr. Sandeep Chawla - President and CEO, EPC, Vindhya Telelinks
          Limited, President, Birla Ericsson Optical Ltd, Director, Birla Visa
          Biera P Ltd; Mr. Rakesh Gada - CMD of Euro Bond; Mr. H.S. Barad - CEO
          of Milcent.
        </p>
        <WsStaticImage
          src="/images/static/excellence-award1.jpg"
          alt="Award Ceremony Image"
          className={styles.image}
          width={960}
          height={337}
          quality={75}
          // loading="lazy"
        />
      </section>
    </>
  );
};

export default ExcellenceAward;
