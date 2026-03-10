import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface NewLaunchesMobileProps {
  data: any;
}
const NewLaunchesMobile: React.FC<NewLaunchesMobileProps> = ({ data }) => {
  return (
    <>
      <section className={styles.launchesmobsection}>
        <div className={styles.launchesmobinner}>
          <div className="container-1200 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.launchesmobheading}>
                  <h2>{data?.title ?? ''}</h2>
                  <p>{data?.subtitle ?? ''}</p>
                </div>
              </div>
            </div>
            <div className={styles.launchesmobcontent}>
              {data?.items?.map((data: any, i: number) => {
                return (
                  <div className={styles.shoproombox} key={i}>
                    {data.map((category: any, index: number) => {
                      return (
                        <Link
                          href={category.link}
                          className={styles.launchesmobcard}
                          key={index}
                        >
                          <div className={styles.shoproomimg}>
                            <Image
                              src={category.imageUrl}
                              alt={category.alt ?? 'poster'}
                              width={192}
                              height={163}
                              // loading="lazy"
                              quality={75}
                            />
                            {category.isNew && (
                              <span className={styles.bestbtnimg}>New</span>
                            )}
                          </div>
                          <div className={styles.shoproomtext}>
                            <h4>{category.name}</h4>
                            <p className={styles.categoryname}>
                              {category.priceOffer}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            <div className={styles.viewmorebtndiv}>
              <Link href="/new-launches" className="btn view-more-white-btn">
                View More
                <WsStaticImage
                  src={'/images/home-new1/ArrowRight.svg'}
                  alt="ArrowRight"
                  width={24}
                  height={20}
                  quality={75}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewLaunchesMobile;
