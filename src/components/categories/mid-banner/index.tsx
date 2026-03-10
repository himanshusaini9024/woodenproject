import React from 'react';
import styles from './style.module.scss';
import Usps from '@/components/homenew/usps/Usps';

interface MidBannerProps {
  items?: any;
  slug?: any;
  isMobile?: boolean;
}

export const imageBaseUrl = `data/ws-nextjs/homenew-${process.env.NEXT_PUBLIC_APP_MODE}`;
export const uspStrip = (mobile: string = '') => {
  const version = 5;
  return {
    banks: [
      {
        image: `${imageBaseUrl}/bank-offers/no-cost-emi${mobile}.png?v=${version}`,
        alt: 'No Cost Emi',
      },
      {
        image: `${imageBaseUrl}/bank-offers/store-offer${mobile}-new11.png?v=${version}`,
        alt: 'Store Offer',
      },
    ],
    usps: [
      {
        image: `${imageBaseUrl}/usps/customers.png`,
        text: '20 Lakh+ Customers',
        alt: '20 Lakh+ Customers Icon',
      },
      {
        image: `${imageBaseUrl}/usps/delivery.png`,
        text: 'Free <br/> Delivery',
        alt: 'Free Delivery & Installation Icon',
      },
      {
        image: `${imageBaseUrl}/usps/warranty.png`,
        text: 'Best <br/> Warranty*',
        alt: 'Best Warranty* Icon',
      },
      {
        image: `${imageBaseUrl}/usps/stores.png`,
        text: `15 Lakh sq. ft. Mfg. Unit`,
        alt: 'Mfg. Unit Icon',
      },
    ],
  };
};

const MidBanner: React.FC<MidBannerProps> = ({ isMobile }) => {
  const finalItems = isMobile ? uspStrip('-m') : uspStrip();

  return (
    <section className={`${styles['sofadiscountsection']} !mb-5`}>
      <div className="container-fluid px-0">
        <Usps items={finalItems} />
      </div>
    </section>
  );
};

export default MidBanner;
