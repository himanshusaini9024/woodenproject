import React from 'react';
// import dynamic from 'next/dynamic';
// const FaqTabs = dynamic(() => import('./faq-tabs'));
import styles from './style.module.scss';
import FaqTabs from './faq-tabs';
interface Props {
  isMobile: boolean;
  faqSearch: string;
  setSearch: (val: string) => void;
  // Define the props for your component here
}

const Faqs: React.FC<Props> = ({
  isMobile,
  faqSearch,
  setSearch,
  /* Destructure props here */
}) => {
  return (
    <div className={styles['bg-white']}>
      <div className={styles.title}>Browse from category</div>

      <FaqTabs
        isMobile={isMobile}
        faqSearch={faqSearch}
        setSearch={setSearch}
      />
    </div>
  );
};

export default Faqs;
