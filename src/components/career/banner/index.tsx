import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Banner = () => {
  return (
    <section className={careerStyle.careerInnerBanner}>
      <div className={careerStyle.container}>
        <div className={careerStyle.careerInnerBannerContent}>
          <WsStaticImage
            src={'/images/about/ws-img.png'}
            alt="Workspace Image"
            width={822}
            height={411}
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
