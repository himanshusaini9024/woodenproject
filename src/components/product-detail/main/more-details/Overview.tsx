import { useState } from 'react';
import dynamic from 'next/dynamic';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from './style.module.scss';

interface OverviewProps {
  description: any;
}

const Overview: React.FC<OverviewProps> = ({ description }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={styles['slider-item']}>
      <div className={styles['slider-head']} onClick={toggleSidebar}>
        Overview
      </div>

      <WsSidebar
        className={styles['slider-content']}
        title="Overview"
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        mainSideBarClass={'overview-sidebar-right'}
      >
        {parseHtml(decodeHTMLEntities(description))}
      </WsSidebar>

      <noscript>
        <div className="p-4 bg-gray-50 border-t text-sm leading-relaxed">
          {parseHtml(decodeHTMLEntities(description))}
        </div>
      </noscript>
    </div>
  );
};

export default Overview;
