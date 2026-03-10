import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

import { capitalize, decodeHTMLEntities } from '@/utils/common';

interface NewArrivalsProps {
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const NewArrivalsMobile: React.FC<NewArrivalsProps> = ({ data }) => {
  return (
    <>
      <section className={styles.arrivalsection}>
        <div className={styles.arrivalinner}>
          <div className="container-1240 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.arrivalheading}>
                  <div className={styles['head-title']}>
                    {decodeHTMLEntities(capitalize(data?.title ?? ''))}
                  </div>
                  <p>{data.subtitle ?? 'Shop Before They Become Old'}</p>
                </div>
              </div>
            </div>
            <div className={styles.arrivalcontent}>
              {data?.items?.map((popsofa: any, index: number) => (
                <Link
                  href={popsofa.url}
                  className={styles.arrivalcard}
                  key={index}
                >
                  <div className={styles.arrivalimg}>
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
                  </div>
                  <div className={styles.arrivaltext}>
                    <p className={styles.name}>{popsofa.name}</p>
                    <p className={styles['price']}>
                      {popsofa.price}{' '}
                      <del className={styles.offprice}>{popsofa.offPrice}</del>
                      <span className={styles.discountoff}>
                        {popsofa.discount}
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewArrivalsMobile;
