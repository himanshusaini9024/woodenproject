import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

import { capitalize, decodeHTMLEntities } from '@/utils/common';

interface NewArrivalsProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const NewArrivals: React.FC<NewArrivalsProps> = ({ data }) => {
  return (
    <section className={styles.arrivalsection}>
      <div className="wdRow ">
        <div className="wdCol-lg-12">
          <p className={styles['head-title']}>
            {decodeHTMLEntities(capitalize(data?.title ?? ''))}
          </p>
          <p className={styles['sub-title']}>
            {data.subtitle ?? 'Shop Before They Become Old'}
          </p>
        </div>
      </div>
      <div className={styles.arrivalcontent}>
        {data?.items?.map((popsofa: any, index: number) => (
          <Link href={popsofa.url} className={styles.arrivalcard} key={index}>
            <figure>
              <Image
                src={`${imageBaseUrl}${popsofa.image?.replaceAll('image/cache/', '')}`}
                alt={popsofa.altText}
                title={popsofa.name}
                width={500}
                height={500}
                data-was-processed="true"
              />
            </figure>
            <p className={styles.name}>{popsofa.name}</p>
            <p className={styles['price']}>
              {popsofa.price}{' '}
              <del className={styles.offprice}>{popsofa.offPrice}</del>
              <span className={styles.discountoff}>{popsofa.discount}</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
