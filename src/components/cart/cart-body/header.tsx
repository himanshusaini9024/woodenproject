import React from 'react';
import styles from './style.module.scss';

interface Props {
  // Define the props for your component here
}

const Header: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <div className={styles['header-cart']}>
      <ul className={styles['header-step']}>
        <li className={styles['active']}>
          <span>Cart</span>
        </li>
        <li>
          <span>Address</span>
        </li>
        <li>
          <span>Payment</span>
        </li>
      </ul>
    </div>
  );
};

export default Header;
