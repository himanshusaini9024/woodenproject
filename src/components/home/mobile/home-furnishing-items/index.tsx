import React from 'react';
import Link from 'next/link';
import { AppDispatch } from '@/store';
import styles from './style.module.scss';
import { useDispatch } from 'react-redux';
import WsImage from '@/components/common/WsImage';
import { showMenu } from '@/store/features/mobileMenuSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
import { homeDecorData, homeFurnishingData } from '../../home-furnishing';
interface HomeFurnishingMobileProps {
  data?: {
    component?: string;
    title?: string;
    subtitle?: string;
    href?: string;
  };
}

const divideArrayIntoChunks = (array: any, chunkSize: any) => {
  const result = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

const HomeFurnishingMobile: React.FC<HomeFurnishingMobileProps> = ({
  data,
}) => {
  const isHomeFurnishing = data?.component === 'home-furnishing';
  const categoryMap = isHomeFurnishing ? homeFurnishingData : homeDecorData;
  const href = data?.href || '/home-furnishing';
  const bgColor = isHomeFurnishing ? '#fff5f0' : '#f5faff';
  const categoryChunks = divideArrayIntoChunks(categoryMap, 4);
  const dispatch = useDispatch<AppDispatch>();
  const handleMenu = (e: any) => {
    e.preventDefault();
    dispatch(showMenu());
  };

  return (
    <>
      <section
        className={styles['home-decor-section']}
        style={{ background: bgColor }}
      >
        <div className={styles['home-decor-inner']}>
          <div className="home-container-1600">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles['home-decor-heading']}>
                  <h2>{data?.title}</h2>
                  <p>{data?.subtitle}</p>
                </div>
              </div>
            </div>
            <div className={styles['home-decor-content']}>
              {categoryChunks.map((chunk, rowIndex) => (
                <div className={styles['home-decor-box']} key={rowIndex}>
                  {chunk.map((category: any, index: any) => (
                    <div className={styles['home-decor-card']} key={index}>
                      <Link
                        href={category.url}
                        className={styles['home-decor-card-link']}
                      >
                        <div className={styles['home-decor-img']}>
                          <figure>
                            <WsImage
                              src={category.image.src}
                              alt={category.image.alt}
                              width={418}
                              height={363}
                              //loading="eager"
                              priority
                              quality={75}
                            />
                          </figure>
                        </div>
                        <div className={styles['home-decor-text']}>
                          <h4> {category.title}</h4>
                          <p>{category.price}</p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className={styles.viewmorebtndiv}>
              <Link
                href={href}
                onClick={handleMenu}
                className={`${styles['view-all-furni']} btn view-all-btn`}
              >
                View More Categories
                <WsStaticImage
                  src="/images/home-new1/ArrowRight.svg"
                  alt="ArrowRight"
                  width={24}
                  height={20}
                  quality={75}
                  // loading="lazy"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default HomeFurnishingMobile;
