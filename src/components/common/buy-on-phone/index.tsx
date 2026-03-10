import Link from 'next/link';
import React from 'react';
import WsStaticImage from '../WsStaticImage';
import styles from './style.module.scss';

interface BuyOnPhoneProps {
  // data: React.ReactNode[];
}
const BuyOnPhone: React.FC<BuyOnPhoneProps> = () => {
  return (
    <>
      <Link href="tel:9314444747" className={styles['buy-on-phone']}>
        <WsStaticImage
          src={'/images/buy-on-phone.png'}
          quality={75}
          height={62}
          width={164}
          alt="furniture"
          className={styles['buy-phone-img']}
        />
      </Link>
    </>
  );
};

export default BuyOnPhone;
