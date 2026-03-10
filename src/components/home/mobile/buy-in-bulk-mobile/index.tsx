import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

interface BuyInBulkMobileProps {
  data: any;
}

const BuyInBulkMobile: React.FC<BuyInBulkMobileProps> = ({ data }) => {
  return (
    <>
      <section className={styles.buybulkmobsection}>
        <div className={styles.buybulkmobinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.buybulkmobheading}>
                <p className={styles['title']}>{data?.title}</p>
                <p className={styles['sub-title']}>{data?.subtitle}</p>
              </div>
            </div>
          </div>
          <div className={styles.buybulkmobcontent}>
            {data?.items?.map((data: any, i: number) => (
              <Link href={data.href} className={styles.buybulkmobcard} key={i}>
                <div className={styles.buybulkmobimg}>
                  <Image
                    width={600}
                    height={448}
                    quality={75}
                    // loading="lazy"
                    src={data.imageSrc}
                    alt={data.alt ?? 'poster'}
                    title={data?.title ?? ''}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BuyInBulkMobile;
