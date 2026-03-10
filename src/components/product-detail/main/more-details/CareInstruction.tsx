import { useState } from 'react';

import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

interface CareInstructionProps {
  data: any;
}

const CareInstruction: React.FC<CareInstructionProps> = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (data === null) {
    return <div>Loading...</div>;
  }
  return (
    <div className={styles['slider-item']}>
      <div className={styles['slider-head']} onClick={toggleSidebar}>
        Care & Instructions
      </div>
      <WsSidebar
        className={styles['slider-content']}
        title="Care & Instructions"
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        mainSideBarClass={'overview-sidebar-right'}
      >
        <div className={styles['care-inst-details']}>
          {parseHtml(decodeHTMLEntities(data?.caring_instructions))}
        </div>
      </WsSidebar>
    </div>
  );
};

export default CareInstruction;
