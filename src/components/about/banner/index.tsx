import React from 'react';
import aboutStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Banner = () => {
  const bannerJson = {
    web: {
      imgSrc: '/images/about/banner-new.jpg',
      alt: 'About Us Banner',
    },
    mobile: {
      imgSrc: '/images/about/mobile-banner.jpg',
      alt: 'About Us Mobile Banner',
    },
  };
  return (
    <>
      <section className={aboutStyle['about-hero-banner']}>      
        <div className={aboutStyle['banner-img']}>
          <WsStaticImage
            src={bannerJson.web.imgSrc}
            alt={bannerJson.web.alt}
            width={2049}
            height={545}
            //loading="eager"
            quality={75}
            priority
          />
        </div>
        <div className={aboutStyle['banner-img-mobile']}>
          <WsStaticImage
            src={bannerJson.mobile.imgSrc}
            alt={bannerJson.mobile.alt}
            width={600}
            height={225}
            //loading="eager"
            priority
            quality={75}
          />
        </div>
      </section>
    </>
  );
};

export default Banner;
