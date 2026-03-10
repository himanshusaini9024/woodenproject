import React from 'react';
// import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
import styles from './style.module.scss';
const PaymentHeaderMobile: React.FC = () => {
  const handleGoBack = (e: React.MouseEvent) => {
    e.preventDefault();
    history.back();
  };
  return (
    <header className={styles['cart-header']}>
      <div className={styles['cart-header-inner']}>
        <div className={styles['cart-header-left']}>
          <a
            href="#"
            onClick={handleGoBack}
            className={styles['cart-header-back']}
          >
            <WsStaticImage
              src={'/images/category/modal-arrow.svg'}
              width={230}
              height={80}
              alt="Home Furniture Online"
            />
            Order Summary
          </a>
        </div>
        <div className={styles['cart-header-right']}>
          <p>Step 3/3</p>
        </div>
      </div>
    </header>
  );
};

export default PaymentHeaderMobile;
