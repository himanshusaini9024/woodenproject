import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface HomeSofasetMobileProps {
  // data: React.ReactNode[];
}

const ShopNowMattressMobile: React.FC<HomeSofasetMobileProps> = () => {
  const postersData = [
    {
      href: 'sofa-cum-beds',
      ariaLabel: 'Bedroom Furniture',
      imgSrc: '/images/home-new1/new-mattress-banner.jpg',
      alt: 'wooden home furniture online',
      title: 'Beds Furniture Online',
    },
  ];

  return (
    <section className={styles.homesofasetsection}>
      <div className="wdRow">
        {postersData.map((poster, index) => (
          <div className="wdCol-lg-12" key={index}>
            <Link
              href={poster.href}
              className={styles.finestbrandcard}
              aria-label={poster.ariaLabel}
            >
              <WsStaticImage
                src={poster.imgSrc}
                alt={poster.alt ?? 'poster'}
                title={poster.title}
                width={585}
                height={508}
                quality={75}
                // loading="lazy"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopNowMattressMobile;
