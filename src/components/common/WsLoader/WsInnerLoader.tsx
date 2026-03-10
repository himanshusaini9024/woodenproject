// components/Loader.tsx

import React from 'react';
import styles from './style.module.scss';

const WsInnerLoader: React.FC = () => {
  return (
    <div className={styles.WsInner}>
      <div className={styles.loader}></div>
    </div>
  );
};

export default WsInnerLoader;
