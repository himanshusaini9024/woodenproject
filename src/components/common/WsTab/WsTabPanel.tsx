import React from 'react';
import styles from './WsTabPanel.module.scss';

interface TabPanelProps {
  value: number;
  index: number;
  orientation?: 'vertical' | 'horizontal'; // New prop for orientation
  children: React.ReactNode;
}

const WsTabPanel: React.FC<TabPanelProps> = ({
  value,
  index,
  orientation = 'horizontal',
  children,
}) => {
  // const tabPanelClass = vertical ? styles.verticalTabPanel : horizontal ? styles.horizontalTabPanel : '';

  const tabPanelClass =
    orientation === 'vertical'
      ? styles.verticalTabPanel
      : styles.horizontalTabPanel;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      className={`${styles.tabPanel} ${tabPanelClass ?? ''}`}
    >
      {value === index && <>{children}</>}
    </div>
  );
};

export default WsTabPanel;
