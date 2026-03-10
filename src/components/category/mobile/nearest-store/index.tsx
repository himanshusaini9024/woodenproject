import CustomLink from '@/components/CustomLink';
import Image from 'next/image';
import React from 'react';
import styles from './style.module.scss';

interface NearestStoreProps {
  // data: React.ReactNode[];
}

const NearestStore: React.FC<NearestStoreProps> = () => {
  const postersData = [
    {
      href: 'offline-furniture-store',
      ariaLabel: 'Offline Furniture Stores',
      imgSrc: '/images/store-new/mobile-store.png',
      alt: 'Woodenstreet Offline Furniture Experirence Store',
      title: 'Woodenstreet Offline Furniture Experirence Store',
    },
  ];

  return (
    <>
      <section className={styles['nearest-store-section']}>
        <div className={styles['nearest-inner']}>
          <div className={styles['nearest-content']}>
            <div className="wdRow">
              {postersData.map((poster, index) => (
                <div className="wdCol-lg-12" key={index}>
                  <CustomLink
                    href={poster.href}
                    className={styles['nearest-card']}
                    aria-label={poster.ariaLabel}
                  >
                    <div className={`${styles['nearest-img']} relative`}>
                      <Image
                        src={poster.imgSrc}
                        alt={poster.alt}
                        title={poster.title}
                        width={585}
                        height={508}
                        quality={100}
                      // loading="lazy"
                      />
                      <div className='absolute bottom-2 left-0 p-3 w-full flex justify-between items-center'>
                        <div className=''>
                          <p className='font-pangrammedium text-font20 tracking-wide text-orange-500 mb-1'>100+ Experience Store</p>
                          {/* <p className='font-pangramregular text-white tracking-wide text-font14 w-64'>Visit Our Nearest Store & Get Extra upto 10% OFF</p> */}
                          <p className='font-pangramregular text-white tracking-wide text-font14 w-64'>Visit Our Store & Get Extra <b className='uppercase font-pangrammedium text-font15'>Upto ₹25,000*</b> Instant Discount</p>
                        </div>
                        <span className='absoulte right-0 bottom-0 inline-block text-right'>
                          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.625 18H30.375" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20.25 7.875L30.375 18L20.25 28.125" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </CustomLink>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NearestStore;
