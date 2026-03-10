import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';

interface GrandCelebrationProps {
  // data: React.ReactNode[];
}

const GrandCelebration: React.FC<GrandCelebrationProps> = () => {
  const sellerData = [
    {
      href: 'product/walken-bed-with-storage-honey-finish',
      imgSrc: '/images/store/furniture-1.png',
      alt: 'furniture website | online furniture shopping',
      title: 'Walken Bed With Storage (King Size, Honey Finish)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'TV Units',
    },
    {
      href: 'product/mcbeth-storage-6-seater-dining-table-set-honey-finish',
      imgSrc: '/images/store/furniture-2.png',
      alt: 'furniture websites | online furniture shopping in India',
      title: 'Mcbeth Storage 6 Seater Dining Table Set (Honey Finish)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'Lounge Chair',
    },
    {
      href: 'product/feltro-sofa-cum-bed-honey-finish',
      imgSrc: '/images/store/furniture-3.png',
      alt: 'cheapest furniture online india | furniture shop near me',
      title: 'Feltro Bed Cum Sofa (King Size, Honey Finish)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'Beds',
    },
    {
      href: 'product/henry-3-seater-sofa-velvet-indigo-blue',
      imgSrc: '/images/store/furniture-4.png',
      alt: 'best furniture online | furniture online stores',
      title: 'Henry 3 Seater Sofa (Velvet, Indigo Blue)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'Wooden Sofa',
    },
    {
      href: 'product/henry-3-seater-sofa-velvet-indigo-blue',
      imgSrc: '/images/store/furniture-1.png',
      alt: 'best furniture online | furniture online stores',
      title: 'Henry 3 Seater Sofa (Velvet, Indigo Blue)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'Wooden Sofa',
    },
    {
      href: 'product/henry-3-seater-sofa-velvet-indigo-blue',
      imgSrc: '/images/store/furniture-2.png',
      alt: 'best furniture online | furniture online stores',
      title: 'Henry 3 Seater Sofa (Velvet, Indigo Blue)',
      productName: 'Starting From ₹ 3,500',
      furniture: 'Wooden Sofa',
    },
  ];

  return (
    <>
      <section className={styles['grand-celeb-section']}>
        <div className={styles['grand-celeb-inner']}>
          <div className="container-1250 px-sm-0">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <h2>Furniture for Every Side of Life</h2>
                  <p>From Quiet Moments to Grand Celebrations</p>
                </div>
              </div>
            </div>
            <div className={styles['grand-celeb-content']}>
              <div className="sellerslider grand-celeb-slider">
                <Swiper
                  slidesPerView={1.4}
                  spaceBetween={15}
                  navigation={true}
                  breakpoints={{
                    768: {
                      slidesPerView: 4,
                      spaceBetween: 15,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {sellerData.map((seller, index) => (
                    <SwiperSlide key={index}>
                      <Link
                        href={seller.href}
                        className={styles['dis-loving-card']}
                      >
                        <div className={styles['dis-loving-img']}>
                          <WsStaticImage
                            className="lazy loaded"
                            src={seller.imgSrc}
                            alt={seller.alt}
                            title={seller.title}
                            width={296}
                            height={258}
                            data-was-processed="true"
                          />
                        </div>
                        <div className={styles['dis-loving-text']}>
                          <h4>{seller.title}</h4>
                          <p>{seller.productName}</p>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GrandCelebration;
