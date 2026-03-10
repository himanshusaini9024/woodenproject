import React from 'react';
import styles from './WsTab.module.scss'; // Import module CSS

interface TabProps {
  label?: string;
  customTabActiveClass?: string;
  index: number;
  selectedTab: number;
  customTabClass?: string;
  orientation?: 'vertical' | 'horizontal'; // New prop for orientation
  onClick: (index: number) => void;
  children?: React.ReactNode;
  customTabContainerClass?: string;
}

const WsTab: React.FC<TabProps> = ({
  label,
  index,
  selectedTab,
  orientation = 'horizontal',
  onClick,
  customTabActiveClass,
  children = null,
  customTabClass,
  customTabContainerClass,
}) => {
  const isActive = selectedTab === index;
  const tabClass = isActive
    ? `${styles.tab} ${styles.activeTab} ${customTabActiveClass ?? ''}`
    : styles.tab;
  const tabContainerClass =
    orientation === 'vertical'
      ? styles.verticalTabContainer
      : styles.horizontalTabContainer;

  const handleClick = () => {
    onClick(index);
  };

  return (
    <div className={`${tabContainerClass} ${customTabContainerClass ?? ''}`}>
      <button
        className={`${tabClass} ${customTabClass ?? ''}`}
        onClick={handleClick}
      >
        {children || label}
      </button>
    </div>
  );

  // return (
  //     <button
  //         style={{
  //             padding: '10px 20px',
  //             cursor: 'pointer',
  //             backgroundColor: isActive ? '#ccc' : '#eee',
  //             border: 'none',
  //             borderBottom: isActive ? '2px solid #000' : 'none'
  //         }}
  //         onClick={() => onClick(index)}
  //     >
  //         {label}
  //     </button>
  // );
};

export default WsTab;
