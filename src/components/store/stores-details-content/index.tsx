import React from 'react';
import styles from './style.module.scss';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';

interface StoresTextProps {
  data?: any;
}

const StoresText: React.FC<StoresTextProps> = ({ data }) => {
  return (
    <>
      <div
        className={styles['store-text-section']}
        data-gtm-vis-has-fired9560732_740="1"
      >
        <div className={`${styles['store-text-inner']} content-common container mx-auto`}>
          <div className={styles['store-text-content']}>
            {data &&
              parseHtml(decodeHTMLEntities(data.description.description_new))}
          </div>
        </div>
      </div>
    </>
  );
};

export default StoresText;
