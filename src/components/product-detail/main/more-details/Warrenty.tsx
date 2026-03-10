import { useState } from 'react';

import dynamic from 'next/dynamic';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from './style.module.scss';

interface WarrentyProps {
  data: any;
}

const Warrenty: React.FC<WarrentyProps> = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {data?.warranty && (
        <div className={styles['slider-item']}>
          <div className={styles['slider-head']} onClick={toggleSidebar}>
            Warranty
          </div>
          <WsSidebar
            className={styles['slider-content']}
            title="Warranty"
            isOpen={isSidebarOpen}
            onClose={toggleSidebar}
            mainSideBarClass={'overview-sidebar-right'}
          >
            <div className={styles['care-inst-details']}>
              {parseHtml(decodeHTMLEntities(data?.warranty))}
            </div>
          </WsSidebar>
        </div>
      )}
    </>
  );
};

export default Warrenty;
