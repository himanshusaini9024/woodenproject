import { useState } from 'react';
import dynamic from 'next/dynamic';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from './style.module.scss';

interface DisclaimerProps {
  data: any;
}
const Disclaimer: React.FC<DisclaimerProps> = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {data?.disclaimer && (
        <div className={styles['slider-item']}>
          <div className={styles['slider-head']} onClick={toggleSidebar}>
            Disclaimer
          </div>
          <WsSidebar
            className={styles['slider-content']}
            title="Disclaimer"
            isOpen={isSidebarOpen}
            onClose={toggleSidebar}
            mainSideBarClass={'overview-sidebar-right'}
          >
            <div className={styles['care-inst-details']}>
              {parseHtml(decodeHTMLEntities(data.disclaimer))}
            </div>
          </WsSidebar>
        </div>
      )}
    </>
  );
};

export default Disclaimer;
