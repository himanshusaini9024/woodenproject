import WsStaticImage from '@/components/common/WsStaticImage';
import { useMediaQuery } from '@react-hook/media-query';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

const NearestStore: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isMobile) return null;

  const postersData = [
    {
      href: 'offline-furniture-store',
      ariaLabel: 'Visit Our Nearest Store',
      imgSrc: '/mobile/images-m/category-new/ws-store.png',
      alt: 'Buy Furniture Offline in India',
      title: 'Buy Furniture Offline',
    },
  ];

  return (
    <section className={styles.neareststoresection}>
      <div className={styles.outdoorinner}>
        <div className={styles.outdoorcontent}>
          <div className="wdRow">
            {postersData.map((poster, index) => (
              <div className="wdCol-lg-12" key={index}>
                <Link
                  href={`${process.env.NEXT_PUBLIC_BASE_URL}/${poster.href}`}
                  className={styles.outdoorcard}
                  aria-label={poster.ariaLabel}
                >
                  <div className={styles.outdoorimg}>
                    <WsStaticImage
                      src={poster.imgSrc}
                      alt={poster.alt ?? 'poster'}
                      title={poster.title}
                      width={585}
                      height={508}
                      quality={75}
                    />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NearestStore;
