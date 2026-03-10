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

interface DiscoverLovingProps {
  // data: React.ReactNode[];
}

const DiscoverLoving: React.FC<DiscoverLovingProps> = () => {
  const sellerData = [
    {
      href: 'product/walken-bed-with-storage-honey-finish',
      imgSrc:
        'data/bed-with-storage/walken-bed-with-storage/updated/updated/honey/1.jpg',
      alt: 'furniture website | online furniture shopping',
      title: 'Walken Bed With Storage (King Size, Honey Finish)',
      productName: 'Walken Bed With Storage (King Size, Honey Finish)',
      price: '₹ 43,898',
      originalPrice: '₹ 71,999',
      discount: '39% OFF',
      shipping: 'Ships in 2 Days',
      saleStatus: 'Best Seller',
    },
    {
      href: 'product/mcbeth-storage-6-seater-dining-table-set-honey-finish',
      imgSrc:
        'data/dining-set/6-seater/mcbeth-storage-6-seater-dining-table-set/updated/honey/updated/looks/updated/1.jpg',
      alt: 'furniture websites | online furniture shopping in India',
      title: 'Mcbeth Storage 6 Seater Dining Table Set (Honey Finish)',
      productName: 'Mcbeth Storage 6 Seater Dining Table Set (Honey Finish)',
      price: '₹ 46,489',
      originalPrice: '₹ 69,999',
      discount: '34% OFF',
      shipping: 'Ships in 7 Days',
      saleStatus: 'Best Seller',
    },
    {
      href: 'product/feltro-sofa-cum-bed-honey-finish',
      imgSrc: 'data/sofa-beds/feltro-sofa-cum-bed/updated/honey/updated/3.jpg',
      alt: 'cheapest furniture online india | furniture shop near me',
      title: 'Feltro Bed Cum Sofa (King Size, Honey Finish)',
      productName: 'Feltro Bed Cum Sofa (King Size, Honey Finish)',
      price: '₹ 39,499',
      originalPrice: '₹ 99,599',
      discount: '58% OFF',
      shipping: 'Ships in 2 Days',
      saleStatus: 'Best Seller',
    },
    {
      href: 'product/henry-3-seater-sofa-velvet-indigo-blue',
      imgSrc:
        'data/fabric-sofa/henry-fabric-sofa/indigo-blue-velvet/revised/updated/updated/1.jpg',
      alt: 'best furniture online | furniture online stores',
      title: 'Henry 3 Seater Sofa (Velvet, Indigo Blue)',
      productName: 'Henry 3 Seater Sofa (Velvet, Indigo Blue)',
      price: '₹ 39,989',
      originalPrice: '₹ 94,999',
      discount: '58% OFF',
      shipping: 'Ships in 7 Days',
      saleStatus: 'Best Seller',
    },
  ];

  return (
    <>
      <section className={styles['dis-loving-section']}>
        <div className={styles['dis-loving-inner']}>
          <div className="container-1250 px-sm-0">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <div className={styles['headingTitle']}>
                    Discover What Everyone’s Loving
                  </div>
                  <p>
                    From ready-made to customized, every style furniture is
                    present here
                  </p>
                </div>
              </div>
            </div>
            <div className={styles['dis-loving-content']}>
              <div className="sellerslider dis-loving-slider">
                <Swiper
                  slidesPerView={1.7}
                  spaceBetween={12}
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
                          <WsImage
                            src={seller.imgSrc}
                            className="lazy loaded"
                            alt={seller.alt}
                            title={seller.title}
                            width={296}
                            height={258}
                            data-was-processed="true"
                          />
                        </div>
                        <div className={styles['dis-loving-text']}>
                          <p>{seller.productName}</p>
                          <div className={styles['dis-loving-price']}>
                            {seller.price}{' '}
                            <del className={styles.offprice}>
                              {seller.originalPrice}
                            </del>
                            <span className={styles.discountoff}>
                              {seller.discount}
                            </span>
                          </div>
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

export default DiscoverLoving;
