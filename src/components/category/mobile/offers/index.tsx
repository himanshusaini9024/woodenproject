import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface OffersMobileProps {
  // data: React.ReactNode[];
}

const OffersMobile: React.FC<OffersMobileProps> = () => {
  const postersData = [
    {
      href: 'bedroom-furniture',
      ariaLabel: 'Bedroom Furniture',
      imgSrc: '/mobile/images-m/category-new/android-banner.jpg',
      alt: 'Buy Bedroom Furniture Online in India',
      title: 'Beds Furniture Online',
    },
  ];

  return (
    <>
      <section className={styles['offers-section']}>
        <div className={styles['offers-inner']}>
          <div className="wdRow">
            {postersData.map((poster, index) => (
              <div className="wdCol-lg-12" key={index}>
                <CustomLink
                  href={poster.href}
                  className={styles['offers-card']}
                  aria-label={poster.ariaLabel}
                >
                  <div className={styles['offers-img']}>
                    <WsStaticImage
                      src={poster.imgSrc}
                      alt={poster.alt}
                      title={poster.title}
                      width={585}
                      height={508}
                      quality={75}
                      // loading="lazy"
                    />
                  </div>
                </CustomLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OffersMobile;
