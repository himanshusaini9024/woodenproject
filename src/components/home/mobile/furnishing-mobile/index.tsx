import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
// import { useDispatch } from 'react-redux';
// import { showMenu } from '@/store/features/mobileMenuSlice';
import WsStaticImage from '@/components/common/WsStaticImage';

interface FurnishingMobileProps {
  data: any;
}
const FurnishingMobile: React.FC<FurnishingMobileProps> = ({ data }) => {
  // const dispatch = useDispatch();
  // const handleViewMore = (e: any) => {
  //   e.preventDefault();
  //   dispatch(showMenu());
  // };

  return (
    <>
      <section className={styles.furnishingmobsection}>
        <div className={styles.furnishingmobinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.furnishingmobheading}>
                <p className={styles['title']}>{data?.title}</p>
                <p className={styles['sub-title']}>{data?.subtitle}</p>
              </div>
            </div>
          </div>
          <div className={styles.modfurniturecontent}>
            <div className="wdRow wdgx-3">
              {data?.items?.map((item: any, i: number) => (
                <div className="wdCol-6" key={i}>
                  <Link href={item.link} className={styles.furnishingmobcard}>
                    <div className={styles.shoproomimg}>
                      <Image
                        src={item.imageUrl}
                        alt={item.alt ?? 'poster'}
                        width={192}
                        height={163}
                        // loading="lazy"
                        quality={75}
                      />
                    </div>
                    <div className={styles.shoproomtext}>
                      <h4>{item.name}</h4>
                      <p className={styles.categoryname}>
                        {item.startingPrice?.replace('Rs ', '₹')}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.viewmorebtndiv}>
            <p className={`${styles['view-all-furni']} btn view-all-btn`}>
              View More Categories
              <WsStaticImage
                src="/images/home-new1/ArrowRight.svg"
                alt="ArrowRight"
                width={24}
                height={20}
                quality={75}
                // loading="lazy"
              />
            </p>
          </div>
        </div>
      </section>
      <section className={styles.mattressmobsection}>
        <div className={styles.storeinner}>
          <div className={styles.storeimg}>
            <Link href="/mattress-online">
              <WsStaticImage
                alt="Mattress Online decor india"
                src={'/images/home-new1/Sofa-Cum-Beds-Gif.gif'}
                width={410}
                height={276}
                // loading="lazy"
                quality={75}
                style={{ width: '100%' }}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FurnishingMobile;
