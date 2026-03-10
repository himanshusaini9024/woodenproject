import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
import Image from 'next/image';

interface ModularFurnitureMobileProps {
  data: any;
  // data: React.ReactNode[];
}
const ModularFurnitureMobile: React.FC<ModularFurnitureMobileProps> = ({
  data,
}) => {
  return (
    <>
      <section className={styles.modfurnituresection}>
        <div className={styles.modfurnitureinner}>
          <div className="container-1330 px-sm-0">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.modfurnitureheading}>
                  <p className={styles['title']}>{data?.title}</p>
                  <p className={styles['sub-title']}>{data?.subtitle}</p>
                </div>
              </div>
            </div>
            <div className={styles.modfurniturecontent}>
              {data?.items?.map((category: any, i: number) => {
                return (
                  <div className={styles.shoproombox} key={i}>
                    {category?.map((cat: any, index: number) => {
                      return (
                        <Link
                          href={cat.link}
                          className={styles.modfurniturecard}
                          key={index}
                        >
                          <div className={styles.shoproomimg}>
                            <Image
                              src={cat.imageUrl}
                              alt={cat.alt ?? 'category'}
                              width={192}
                              height={163}
                              // loading="lazy"
                              quality={75}
                            />
                          </div>
                          <div className={styles.shoproomtext}>
                            <div className={styles.categoryname}>
                              {cat.name}
                            </div>
                            <p className={styles.categoryname}>
                              {cat.price.replaceAll('Rs ', '₹')}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            <div className={styles.viewmorebtndiv}>
              <Link
                href="/modular-furniture"
                className={`${styles['view-all-furni']} btn view-all-btn`}
              >
                Explore More
                <WsStaticImage
                  src={'/images/home-new1/ArrowRight.svg'}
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

export default ModularFurnitureMobile;
