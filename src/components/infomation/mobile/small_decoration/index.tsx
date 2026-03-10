import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Item {
  url: string;
  name: string;
  startingPrice: string;
  imgSrc: string;
  altText: string;
}

interface BudgetProps {
  data: {
    title: string;
    subtitle?: string;
    items: Item[];
  };
}

// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || ''; // Ensure a fallback

const SmallDecoratingMobile: React.FC<BudgetProps> = ({ data }) => {
  return (
    <section className={styles.budgetSection}>
      <div className="container-1600">
        <div className={styles.budgetInner}>
          <p className={styles.budgetTitle}>{data.title}</p>
          {data.subtitle && (
            <p className={styles.budgetSubtitle}>{data.subtitle}</p>
          )}
        </div>
        {/* Items Grid */}
        <div className={styles.budgetGrid}>
          {data.items && data.items.length > 0 ? (
            data.items.map((item, index) => (
              <Link href={item.url} key={index} passHref>
                <WsStaticImage
                  src={`/${item.imgSrc}`}
                  alt={item.altText}
                  title={item.name}
                  width={750}
                  height={650}
                  className={styles.budgetImage}
                />
                <p className={styles['budgetText']}>{item.name}</p>
                <p className={styles['budgetText-subtitle']}>
                  {item.startingPrice}
                </p>
              </Link>
            ))
          ) : (
            <p className={styles.noItems}>No items available</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SmallDecoratingMobile;
