import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import styles from './style.module.scss';

interface StoreBannerProps {
  // data: React.ReactNode[];
}
const StoreBanner: React.FC<StoreBannerProps> = () => {
  return (
    <>
      {/* breadcrumb */}
      <section className={styles['breadcrumb-section']}>
        <div className="container-1240">
          <div className={`${styles['breadcrumbs']}`}>
            <ul>
              <li>
                <a className={`${styles['bread-link']}`}>Home</a>
              </li>
              <li>
                <a className={`${styles['bread-link']} ${styles['']}`}>
                  Offline Furniture Stores
                </a>
              </li>
              <li>
                <a className={`${styles['bread-link']} ${styles['active']}`}>
                  Bangalore
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* store-section */}
      <section className={styles['store-section']}>
        <div className="container-fluid">
          <div className={styles['store-inner']}>
            <h3> Namaskara Bengaluru</h3>
            <p className={styles['text-small']}>Welcome to Our Stores</p>
            <hr className={styles['border-line']} />
            <h4>GET Extra</h4>
            <h2>Upto ₹25,000* Instant Discount</h2>
            <p className={styles['text']}>
              On Shopping from Your Nearest Stores
            </p>
            <div className={styles['svcs-store-btn']}>
              <a className="btn btn-primary rounded-pill ml-0">
                <WsStaticImage
                  src={'/images/store/MapTrifold.svg'}
                  quality={75}
                  height={24}
                  width={24}
                  alt="furniture"
                />{' '}
                Stores in Bangalore
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StoreBanner;
