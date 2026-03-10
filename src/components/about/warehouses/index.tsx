import React from 'react';
import dynamic from 'next/dynamic';
import aboutStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

const Warehouses = () => {
  const wareHouseJson = {
    titleLineOne: 'Warehouses &',
    titleLineTwo: 'Supply Chain',
    description: `Fully Centralized WMS systems across all our warehouses helps monitor all your orders closely so that none of them get delayed. Our well-equipped delivery centers ensure that all the products stay safe and untouched before they reach you. Well researched routes and ample delivery vehicles help us optimize the journey of your order to its best, making the finest furniture reach you ASAP.`,
    subtitle: '300+ Distribution Center',
    subtitleInfo: '150+ On-Road Vehicles',
    warehouseImages: [
      {
        imgSrc: '/images/about/about-img-1.jpg',
        alt: 'Warehouse Image 1',
      },
      {
        imgSrc: '/images/about/about-img-2.jpg',
        alt: 'Warehouse Image 2',
      },
      {
        imgSrc: '/images/about/about-img-3.jpg',
        alt: 'Warehouse Image 3',
      },
      {
        imgSrc: '/images/about/about-img-4.jpg',
        alt: 'Warehouse Image 4',
      },
      {
        imgSrc: '/images/about/about-img-5.jpg',
        alt: 'Warehouse Image 5',
      },
      {
        imgSrc: '/images/about/about-img-6.jpg',
        alt: 'Warehouse Image 6',
      },
    ],
  };
  return (
    <div className={aboutStyle['main-wrapper']}>
      <section
        className={`${aboutStyle['about-section']} ${aboutStyle['about-section-active']}`}
      >
        <div className="container-1200">
          <div className={aboutStyle['about-details']}>
            <div className={aboutStyle['about-left']}>
              <h1>
                {wareHouseJson.titleLineOne}
                <span> {wareHouseJson.titleLineTwo}</span>
              </h1>
              <p className={aboutStyle['about-left-disc-desk']}>
                {wareHouseJson.description}
              </p>
              <div className={aboutStyle['about-left-disc-mob']}>
                <TextExpand
                  content={wareHouseJson.description}
                  className={'supply-read-more'}
                />
                {/* Fully Centralized WMS systems across all our warehouses helps
                monitor all your orders closely so that none of them get dela{' '}
                <Link href="#" className={aboutStyle['about-readmore']}>
                  Read More
                </Link> */}
              </div>

              <ul>
                <li>{wareHouseJson.subtitle}</li>
                <li>{wareHouseJson.subtitleInfo}</li>
              </ul>
            </div>
            <div className={aboutStyle['about-right']}>
              <div className={aboutStyle['about-right-content']}>
                {wareHouseJson.warehouseImages.map((image, i) => {
                  return (
                    <div className={aboutStyle['card']} key={i}>
                      <WsStaticImage
                        src={image.imgSrc}
                        alt={image.alt}
                        width={225}
                        height={190}
                        // loading="lazy"
                        quality={75}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Warehouses;
