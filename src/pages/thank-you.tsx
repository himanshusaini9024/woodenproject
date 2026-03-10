'use client';
import React from 'react';
import styles from '@/components/thankyou/order-confirm/style.module.scss';
import OrderConfirmation from '@/components/thankyou/order-confirm';
import Analytics from '@/utils/anylitics';
import HocHead from '@/components/HOC/HocHead';
import ThankYouFooter from '@/components/thankyou/thank-you-footer';
import ThankYouHeader from '@/components/thankyou/thank-you-header';
import HeaderMobile from '@/layout/components/mobile/HeaderMobile';
import useIsMobile from '@/hooks/useMediaQuery';

const ThankYouNew: React.FC = () => {
  const isMobile = useIsMobile();
  const hocHeadData = {
    meta: {
      title: 'Thank You | Wooden Street',
      description: `Thank you for your purchase! Your order has been received. We'll keep you updated every step of the way — only at Wooden Street.`,
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Analytics />
      {isMobile ? <HeaderMobile /> : <ThankYouHeader />}
      <div className={styles.sectionConfrim}>
        <div className={`${styles.container} ${styles['order-confirmation']}`}>
          <OrderConfirmation />
        </div>
      </div>
      <ThankYouFooter />
    </>
  );
};

export default ThankYouNew;