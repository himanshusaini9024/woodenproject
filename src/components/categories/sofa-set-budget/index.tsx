import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsImage from '@/components/common/WsImage';

interface SofasetBudgetProps {
  // data: React.ReactNode[];
}

const SofasetBudget: React.FC<SofasetBudgetProps> = () => {
  const exploresofa = [
    {
      name: 'Sofa Set Under ₹10,000',
      slug: 'ira-collection',
      image:
        'data/seventh-heaven/grey-three-seater-orthopedic-washable-jute-fabric-sofa-cum-bed-with-3-cushions/updated/1.jpg',
    },
    {
      name: 'Sofa Set Under ₹25,000',
      slug: 'fiona-collection',
      image:
        'data/fabric-sofa/arbor-3-seater-sofa/new-desgin/new-set/chestnut-brown/3.jpg',
    },
    {
      name: 'Sofa Set Under ₹40,000',
      slug: 'veda-collection',
      image:
        'data/fabric-sofa/Fabric-Sofa-Combination/magnolia-beige/image/301.jpg',
    },

    {
      name: 'All Sofas',
      slug: 'adolph-collection',
      image:
        'data/wooden-sofa/saket-2-seater-teak-wood-cane-sofa-sand-beige/1-seater/1.jpg',
    },
  ];

  return (
    <>
      <section className={styles.sofabudgetsection}>
        <div className={styles.sofabudgetinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.sofabudgetheading}>
                <h2>Sofa Set Price That Fits In Budget</h2>
                <p>
                  When searching for a reasonable price sofa set under budget is
                  a top priority. These options will help you find unique sofas
                  within your budget while still meeting your style and comfort
                  preferences.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.sofabudgetcontent}>
            <div className="explore-sofa-slider">
              <Swiper
                slidesPerView={1}
                spaceBetween={12}
                navigation={true}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                  },
                }}
                modules={[Navigation]}
                className="mySwiper"
              >
                {exploresofa.map((explsofa, index) => (
                  <SwiperSlide key={index}>
                    <Link
                      href={explsofa.slug}
                      className={styles.sofabudgetcard}
                    >
                      <div className={styles.sofabudgetimg}>
                        <WsImage
                          className="lazy loaded"
                          src={explsofa.image}
                          alt={explsofa.image}
                          width={500}
                          height={500}
                          data-was-processed="true"
                        />
                      </div>
                      <div className={styles.sofabudgettext}>
                        <h4>{explsofa.name}</h4>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SofasetBudget;
