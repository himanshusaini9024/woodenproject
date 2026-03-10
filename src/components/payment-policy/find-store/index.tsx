import React from 'react';
import styles from './style.module.scss';

interface FindStoreProps {
  // data: React.ReactNode[];
}

const FindStore: React.FC<FindStoreProps> = () => {
  return (
    <>
      <section className={styles['find-store-section']}>
        <div className={styles['find-store-inner']}>
          <div className={styles['find-store-content']}>
            <h2>Visit our nearest store</h2>
            <p>
              and get extra upto <span>₹10,000* Cashback</span>
            </p>
            <a className="btn-primary find-store-btn">Find Store</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default FindStore;
