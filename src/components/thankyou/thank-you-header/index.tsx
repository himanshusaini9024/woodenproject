import React from 'react';
import Link from 'next/link';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const CartHead: React.FC = () => {
  return (
    <header className={styles['cart-header']}>
      <div className={`container-1240`}>
        <Link href="/" className={styles.logo}>
          <WsStaticImage
            src={'/images/header/new-logo.svg'}
            width={230}
            height={80}
            alt="Home Furniture Online"
          />
        </Link>
        <div className={styles.right}>
          <p>
            <span>Have Questions? We're here to help</span>
            <br />
            Call : +91-9314444747
          </p>
        </div>
      </div>
    </header>
  );
};

export default CartHead;
