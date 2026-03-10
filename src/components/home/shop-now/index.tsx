import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import React from 'react';
import styles from './style.module.scss';

interface ShopNowProps {
  items: any;
}

const ShopNow: React.FC<ShopNowProps> = ({ items }) => {
  return (
    <section className={styles.mettresssection}>
      <div className="container-fluid">
        <div className={styles.mettressinner}>
          {items.items.map((item: any, index: number) => (
            <CustomLink
              href={item.href}
              key={index}
              className={`${styles['mettressimg']} ${styles['mettressimg-off']}`}

              webengageEvent="Banner Clicked"
              webengageProps={{
                bannerIndex: index,
                "Banner Name": item.title,
                'Banner Category': 'Home Banner Shop now',
                "section": "Shop now",
                Source: 'Home'
              }}

            >
              <WsStaticImage
                src={item.image}
                alt={item.alt}
                title={item?.title}
                width={895}
                height={410}
                quality={75}
              />
            </CustomLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopNow;
