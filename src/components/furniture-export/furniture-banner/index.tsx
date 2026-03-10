import React from 'react';
import furnitureBannerStyle from '../furniture-banner/style.module.scss';

const FurnitureBanner = () => {
  return (
    <section className={furnitureBannerStyle.furnitureBannerSection}>
      <div className={furnitureBannerStyle.furnitureBannerInner}>
        <div className="wdRow">
          <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
            <div className={furnitureBannerStyle.bannerContent}>
              <div className={furnitureBannerStyle.bannerContentIn}>
                <h2>India's largest and best</h2>
                <h1>Wooden Furniture Exporters</h1>
                <div className={furnitureBannerStyle.bannerBtn}>
                  <a>Call Us : +91-9314444747</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FurnitureBanner;
