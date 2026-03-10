import React from 'react';
import styles from './style.module.css';

interface BarProps {
  type: 1 | 2 | 3 | 4 | 5;
  widthPercentage: number;
}

const WsBar: React.FC<BarProps> = ({ type, widthPercentage }) => {
  const getColorForType = (type: number): string => {
    switch (type) {
      case 1:
        return '#f1f1f1';
      case 2:
        return '#f1f1f1';
      case 3:
        return '#00bcd4';
      case 4:
        return '#2196f3';
      case 5:
        return '#4caf50';
      default:
        return 'black';
    }
  };

  const color = getColorForType(type);

  return (
    <>
      <div
        className={styles.filledBar}
        style={{ backgroundColor: color, width: `${widthPercentage}%` }}
      ></div>
    </>
  );
};

export default WsBar;
