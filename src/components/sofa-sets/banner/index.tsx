import React from 'react';
import bannerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Banner = () => {
  return (
    <>
      <section className={bannerStyle['banner-section']}>
        <div className="container-1240 px-sm-0">
          <div className={bannerStyle['banner-breadcump']}>
            <ul>
              <li>
                <a className={bannerStyle['breadcump-list']}>Home</a>
              </li>
              <li>About Us</li>
            </ul>
          </div>
          <div className={bannerStyle['banner-img']}>
            <WsStaticImage
              src={'/images/sofa-sets/banner-img.jpg'}
              width={1240}
              height={398}
              alt="banner image"
              className={bannerStyle['banner-desk']}
            />
            <WsStaticImage
              src={'/images/sofa-sets/banner-mobile.png'}
              width={1240}
              height={398}
              alt="banner image"
              className={bannerStyle['banner-mobile']}
            />
          </div>
          <div className={bannerStyle['offer-img']}>
            <WsStaticImage
              src={'/images/sofa-sets/hdfc-offer-img.jpg'}
              width={1240}
              height={110}
              alt="offer image"
              className={bannerStyle['offer-img-desktop']}
            />
            <WsStaticImage
              src={'/images/sofa-sets/bank-offer-mobile.png'}
              width={320}
              height={35}
              alt="offer image"
              className={bannerStyle['offer-img-mobile']}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
