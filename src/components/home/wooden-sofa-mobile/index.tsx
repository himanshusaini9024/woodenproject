import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

const WoodenSofaMobile: React.FC = () => {
  const postersData = [
    {
      href: 'wooden-sofa',
      ariaLabel: 'Bedroom Furniture',
      imgSrc: '/images/home-new1/sofa-sets-mobile.jpg',
      alt: 'Buy Wooden Sofa Furniture Online for Home',
      title: 'Wooden Sofa Furniture',
    },
  ];

  return (
    <>
      <section className={styles.homesofasetsection}>
        <div className={styles.homesofasetinner}>
          <div className={styles.finestbrandcontent}>
            <div className="wdRow">
              {postersData.map((poster, index) => (
                <div className="wdCol-lg-12" key={index}>
                  <Link
                    href={poster.href}
                    className={styles.finestbrandcard}
                    aria-label={poster.ariaLabel}
                  >
                    <div className={styles.finestbrandimg}>
                      <Image
                        src={poster.imgSrc}
                        alt={poster.alt}
                        title={poster.title}
                        width={585}
                        height={508}
                        quality={75}
                        // loading="lazy"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.newcollectionmobbanner}>
        <div className={styles.storeinner}>
          <div className={styles.storeimg}>
            <Link href="/home-temple">
              <WsStaticImage
                alt="Home Temple Furniture"
                src={'/images/home-new1/new-collection-banner.jpg'}
                width={1826}
                height={204}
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

export default WoodenSofaMobile;
