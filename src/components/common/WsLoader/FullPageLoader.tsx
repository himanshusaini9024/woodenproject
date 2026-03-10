// components/FullPageLoader.tsx

import React from 'react';
import styles from './fullpage.module.scss';

const FullPageLoader: React.FC = () => {
  return (
    <div className={styles.overlay}>
      <div className={styles.loader}></div>
    </div>
  );
};

export default FullPageLoader;
