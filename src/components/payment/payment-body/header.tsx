import React from 'react';
import styles from './style.module.scss';
import { useRouter } from 'next/router';

interface Props {
  isUserAuthorized?: any;
  // Define the props for your component here
}

const Header: React.FC<Props> = ({
  isUserAuthorized,
  /* Destructure props here */
}) => {
  const router = useRouter();
  return (
    <div className={styles['header-cart']}>
      <ul className={styles['header-step']}>
        <li className={`${styles['active']} ${styles['pointer']}`}>
          <span onClick={() => router.push('/cart')}>Cart</span>
        </li>
        <li className={`${styles['active']} ${styles['pointer']}`}>
          <span onClick={() => !isUserAuthorized && router.push('/guest')}>
            Address
          </span>
        </li>
        <li className={styles['active']}>
          <span>Payment</span>
        </li>
      </ul>
    </div>
  );
};

export default Header;
