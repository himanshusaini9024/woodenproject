import React from 'react';
import styles from './style.module.scss';

interface BuySofaSetOnlineProps {
  // data: React.ReactNode[];
}

const BuySofaSetOnline: React.FC<BuySofaSetOnlineProps> = () => {
  return (
    <>
      <section className={styles.sofasettextsection}>
        <div className={styles.sofasettextinner}></div>
      </section>
    </>
  );
};

export default BuySofaSetOnline;
