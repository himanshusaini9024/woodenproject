import React from 'react';
// import Link from 'next/link';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const GuestHeaderMobile: React.FC = () => {
  return (
    <header className={styles['cart-header']}>
      <div className={styles['cart-header-inner']}>
        <div className={styles['cart-header-left']}>
          <a
            onClick={() => history.back()}
            className={styles['cart-header-back']}
          >
            <WsStaticImage
              src={'/images/category/modal-arrow.svg'}
              width={230}
              height={80}
              alt="Home Furniture Online"
            />
            Address
          </a>
        </div>
        <div className={styles['cart-header-right']}>
          <p>Step 2/3</p>
        </div>
      </div>
    </header>
  );
};

export default GuestHeaderMobile;
