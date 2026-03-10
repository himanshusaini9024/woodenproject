import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

interface CategoryProps {
  topBannerData?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const Category: React.FC<CategoryProps> = ({ topBannerData }) => {
  return (
    <>
      <div className={styles.categorynemu}>
        <div className="container-1200">
          <ul className={styles.catgnemulist}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/sofa-sets" className={styles.active}>
                Sofa Set
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <section className={styles.sofabannersection}>
        <div className={styles.sofabannerinner}>
          <div className="container-1240">
            <div className="wdRow">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <Link
                  href={topBannerData?.href}
                  className={styles.sofabannerimg}
                >
                  <Image
                    src={`${imageBaseUrl?.replaceAll('cache/', '')}${topBannerData?.imgSrc}`}
                    alt={topBannerData?.altText}
                    title={topBannerData?.altText ?? ''}
                    width={895}
                    height={410}
                    // loading="lazy"
                    quality={75}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Category;
