import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ShopNowHomeProps {
  // data: any;
}
const ShopNowHome: React.FC<ShopNowHomeProps> = () => {
  return (
    <>
      <section className={styles['shop-now-home']}>
        <div className="container-1330 p-0">
          <div className={styles['shop-now-home-inner']}>
            <Link href="/home-temple" className={styles['shop-now-home-img']}>
              <WsStaticImage
                src={'/images/home-new1/new-temple-banner.jpg'}
                alt="Home Temple"
                title="Home Temple"
                width={895}
                height={410}
                // loading="lazy"
                quality={75}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopNowHome;
