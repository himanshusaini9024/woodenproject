import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

interface CategoryProps {
  slug?: any;
  name?: any;
  topBannerData: any;
  midBannerData?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const Category: React.FC<CategoryProps> = ({ slug, name, topBannerData }) => {
  const topBanner = topBannerData[0];
  // const midBanner = midBannerData[0];

  return (
    <>
      <div className={styles.categorynemu}>
        <div className="container-1200">
          <ul className={styles.catgnemulist}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link
                href={`/${slug ? slug : 'sofa-sets'}`}
                className={styles.active}
              >
                {name || 'Sofa Set'}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <section className={styles.sofabannersection}>
        <div className={styles.sofabannerinner}>
          <div className="container-fluid">
            <div className="wdRow">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <Link href={topBanner.href} className={styles.sofabannerimg}>
                  <Image
                    src={`${imageBaseUrl?.replaceAll('cache/', '')}${topBanner.imgSrc}`}
                    alt={topBanner.altText}
                    title={topBanner?.altText ?? ''}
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
      {/* <section className={styles.sofadiscountsection}>
        <div className={styles.discountinner}>
          <div className="container-1240">
            <div className={styles.discountimg}>
              <Image
                src={`${imageBaseUrl?.replaceAll('cache/', '')}${midBanner.imgSrc}`}
                alt={midBanner.altText}
                width={'1600'}
                height={'142'}
                quality={75}
              />
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
};

export default Category;
