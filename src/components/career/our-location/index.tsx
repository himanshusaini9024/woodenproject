import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const OurLocation = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section className={careerStyle['section-our-location']}>
        <div className={careerStyle['container']}>
          <div className={careerStyle['section-our-location-title']}>
            <h2>Our Locations</h2>
            <ul className={careerStyle['store-count']}>
              <li>
                <span>100+</span> Experience Stores
              </li>
              <li>
                <span>7+</span> Offices
              </li>
              <li>
                <span>350+</span> Delivery Centers
              </li>
            </ul>
          </div>
          <div className={careerStyle['map-image']}>
            <WsStaticImage
              src={'/images/about/map-img-mobile.png'}
              alt="Map showing locations"
              width={880}
              height={584}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurLocation;
