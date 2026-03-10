import { useState } from 'react';
import dynamic from 'next/dynamic';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from './style.module.scss';

interface TermsProps {
  data: any;
}

const Terms: React.FC<TermsProps> = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {data?.t_and_c && (
        <div className={styles['slider-item']}>
          <div className={styles['slider-head']} onClick={toggleSidebar}>
            Terms And Conditions
          </div>
          <WsSidebar
            className={styles['slider-content']}
            title="Terms And Conditions"
            isOpen={isSidebarOpen}
            onClose={toggleSidebar}
            mainSideBarClass={'overview-sidebar-right'}
          >
            <div className={styles['care-inst-details']}>
              {parseHtml(decodeHTMLEntities(data.t_and_c))}
            </div>
          </WsSidebar>
        </div>
      )}
    </>
  );
};

export default Terms;
