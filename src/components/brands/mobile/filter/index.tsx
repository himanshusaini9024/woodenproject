import WsImage from '@/components/common/WsImage';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

interface FilterMobileProps {
  data: any;
}

const FilterMobile: React.FC<FilterMobileProps> = ({ data }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    window.addEventListener('scroll', () => setScrollY(window.scrollY));
    return () => window.removeEventListener('scroll', () => setScrollY(0));
  }, []);

  return (
    <div
      className={`${styles['filter-section']} ${scrollY > 300 ? styles['shrink-h'] : ''}`}
    >
      <div className={styles['filter-top']}>
        <ul className={styles['filter-tab']}>
          {data.slice(0, 6).map((category: any, inx: any) => (
            <li key={inx}>
              <Link href={`/${category.keyword}`} className={styles['tab-btn']}>
                <div className={`${styles['filter-sofa-img']}`}>
                  <WsImage
                    src={category?.filter_image}
                    // src={`${imageBaseUrl}${addCoordinatesToImagePath(category?.filter_image, 100, 100)}`}
                    alt="img"
                    width={66}
                    height={72}
                    quality={75}
                    // loading="lazy"
                  />
                </div>
                <p> {category.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FilterMobile;
