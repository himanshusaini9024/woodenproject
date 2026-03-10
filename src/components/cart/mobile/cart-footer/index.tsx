import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
interface Props {
  // Define the props for your component here
}
const CartFooterMobile: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <footer className={styles['cart-footer']}>
      <div className="container-1100">
        <div className={styles['cart-footer-content']}>
          <div className={styles['left']}>
            <span>
              © 2015-{new Date().getFullYear()} Woodenstreet.com. All rights
              reserved.
            </span>
          </div>
          <div className={styles['right']}>
            <WsStaticImage
              height={150}
              width={400}
              quality={75}
              //loading="eager"
              priority
              src={'/images/cart-payment.jpg'}
              alt=""
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CartFooterMobile;
