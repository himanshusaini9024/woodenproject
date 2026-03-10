import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
// import WsStaticImage from '@/components/common/WsStaticImage';

interface NewCollectionMobileProps {
  data: any;
}
const NewCollectionMobile: React.FC<NewCollectionMobileProps> = ({ data }) => {
  return (
    <>
      <section className={styles.newcollectionmobsection}>
        <div className={styles.newcollectionmobinner}>
          <div className="container-1200 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.newcollectionmobheading}>
                  <h2>{data?.title}</h2>
                  <p>{data?.subtitle}</p>
                </div>
              </div>
            </div>
            <div className={styles.shoproomcontent}>
              {data?.items?.map((collection: any, i: number) => {
                return (
                  <div className={styles.shoproombox} key={i}>
                    {collection.map((data: any, index: number) => {
                      return (
                        <Link
                          href={data.href}
                          key={index}
                          className={styles.newcollectionmobcard}
                        >
                          <div className={styles.shoproomimg}>
                            <Image
                              src={data.image}
                              alt={data.alt ?? 'poster'}
                              width={192}
                              height={163}
                              // loading="lazy"
                              quality={75}
                            />
                          </div>
                          <div className={styles.shoproomtext}>
                            <h4>{data.name}</h4>
                            <p className={styles.categoryname}>
                              {data.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewCollectionMobile;
