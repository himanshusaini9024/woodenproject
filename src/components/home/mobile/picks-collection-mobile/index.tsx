import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

interface PicksCollectionProps {
  data: any;
}

const PicksCollection: React.FC<PicksCollectionProps> = ({ data }) => {
  return (
    <section className={styles.pickscollecsection}>
      <div className="wdRow">
        <div className="wdCol-lg-12">
          <div className={styles.pickscollecheading}>
            <p className={styles['title']}>{data?.title}</p>
            <p className={styles['sub-title']}>{data?.subtitle}</p>
          </div>
        </div>
      </div>
      <div className="wdRow wdgx-2">
        {data?.items?.map((product: any, index: number) => (
          <div className="wdCol-4" key={index}>
            <Link href={product.href} className={styles.pickscolleccard}>
              <Image
                src={product.imageSrc}
                alt={product.alt ?? 'poster'}
                title={product.name}
                // loading="lazy"
                quality={100}
                width={400}
                height={400}
                sizes="100vw"
              />
              <p className={styles['category-name']}>{product.name}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PicksCollection;
