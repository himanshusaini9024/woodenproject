import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
// import dynamic from 'next/dynamic';
// const MobileFAQTab = dynamic(() => import('./mobile'));
// const WebFAQTab = dynamic(() => import('./web'));
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { getCustomerHelp } from '@/store/features/commonSlice';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import MobileFAQTab from './mobile';
import WebFAQTab from './web';

interface Props {
  isMobile: boolean;
  faqSearch: string;
  setSearch: (val: string) => void;
}

const FaqTabs: React.FC<Props> = ({ isMobile, faqSearch, setSearch }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [faq, setFaq] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchHelp();
  }, []);

  const fetchHelp = async () => {
    const response: any = await dispatch(getCustomerHelp());
    if (response?.payload?.code === 200) {
      const faqList = response?.payload?.data?.data;
      if (faqList?.length > 0) setFaq(faqList);
    }
    setLoading(false);
  };

  return (
    <>
      {loading && (
        <div
          /* className={styles['emi-plan-options-modal']} */ style={{
            minHeight: '433px',
            position: 'relative',
          }}
        >
          <Skeleton count={7} height={50} width={'800'} />
        </div>
      )}
      <div
        className={styles['emi-plan-options-modal']}
        style={{ display: loading ? 'none' : '' }}
      >
        {isMobile ? (
          <MobileFAQTab categoryFaqs={faq} />
        ) : (
          <WebFAQTab
            categoryFaqs={faq}
            faqSearch={faqSearch}
            setSearch={setSearch}
          />
        )}
      </div>
    </>
  );
};

export default FaqTabs;
