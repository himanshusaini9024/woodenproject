import React from 'react';
import supplierSliderStyle from '../suplier-slider/style.module.scss';

import WsStaticImage from '@/components/common/WsStaticImage';
import { Swiper, SwiperSlide } from 'swiper/react';

const scrollToTop = () => {
  window.scrollTo({
    top: 500,
    behavior: 'smooth',
  });
};
const SupplierSlider = () => {
  return (
    <section className={supplierSliderStyle.supplierSliderSection}>
      <div className={supplierSliderStyle.container}>
        <div className={supplierSliderStyle.supplierDeskInner}>
          <div className={supplierSliderStyle.sectionTitle}>
            <h2>
              Dedicated Wooden{' '}
              <strong>Furniture Manufacturer & Suppliers</strong>
            </h2>
            <p>
              Wooden Street leading furniture exporters from India offers a
              broad range of solid wood furniture serving a large clientele base
              across the globe.
            </p>
            <div className={supplierSliderStyle.supplierDeskBtn}>
              <span onClick={scrollToTop}>Inquire Now</span>
            </div>
          </div>
          <div className={supplierSliderStyle.supplierDeskRow}>
            <div className="wdRow wdgx-lg-3 wdgx-2">
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-12 wdCol-12">
                <div className={supplierSliderStyle.bannerContent}>
                  <div className={supplierSliderStyle.bannerContentIn}>
                    <div className={supplierSliderStyle.bannerContentImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/new-york.jpg'}
                        width={400}
                        height={400}
                        alt="Picture of the author"
                      />
                      <span className={supplierSliderStyle.country}>
                        NEW YORK
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-12 wdCol-12">
                <div className={supplierSliderStyle.bannerContent}>
                  <div className={supplierSliderStyle.bannerContentIn}>
                    <div className={supplierSliderStyle.bannerContentImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/copenhagen.jpg'}
                        width={400}
                        height={400}
                        alt="Picture of the author"
                      />
                      <span className={supplierSliderStyle.country}>
                        COPENHAGEN
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-12 wdCol-12">
                <div className={supplierSliderStyle.bannerContent}>
                  <div className={supplierSliderStyle.bannerContentIn}>
                    <div className={supplierSliderStyle.bannerContentImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/dubai.jpg'}
                        width={400}
                        height={400}
                        alt="Picture of the author"
                      />
                      <span className={supplierSliderStyle.country}>DUBAI</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-12 wdCol-12">
                <div className={supplierSliderStyle.bannerContent}>
                  <div className={supplierSliderStyle.bannerContentIn}>
                    <div className={supplierSliderStyle.bannerContentImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/sydney.jpg'}
                        width={400}
                        height={400}
                        alt="Picture of the author"
                      />
                      <span className={supplierSliderStyle.country}>
                        SYDNEY
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ======= mobile slider start ======== */}
          <div className={supplierSliderStyle.supplierMobileRow}>
            <Swiper
              spaceBetween={10}
              slidesPerView={1.18}
              centeredSlides={true}
              breakpoints={{
                // when window width is >= 640px
                640: {
                  spaceBetween: 15,
                  slidesPerView: 1.12,
                  centeredSlides: true,
                },
              }}
            >
              <SwiperSlide>
                <div className={supplierSliderStyle.sliderSlide}>
                  <div className={supplierSliderStyle.sliderImg}>
                    <WsStaticImage
                      src={'/images/furniture-export/new-york.jpg'}
                      width={400}
                      height={400}
                      alt="Picture of the author"
                    />
                    <span className={supplierSliderStyle.country}>
                      NEW YORK
                    </span>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className={supplierSliderStyle.sliderSlide}>
                  <div className={supplierSliderStyle.sliderImg}>
                    <WsStaticImage
                      src={'/images/furniture-export/copenhagen.jpg'}
                      width={400}
                      height={400}
                      alt="Picture of the author"
                    />
                    <span className={supplierSliderStyle.country}>
                      COPENHAGEN
                    </span>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className={supplierSliderStyle.sliderSlide}>
                  <div className={supplierSliderStyle.sliderImg}>
                    <WsStaticImage
                      src={'/images/furniture-export/dubai.jpg'}
                      width={400}
                      height={400}
                      alt="Picture of the author"
                    />
                    <span className={supplierSliderStyle.country}>DUBAI</span>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className={supplierSliderStyle.sliderSlide}>
                  <div className={supplierSliderStyle.sliderImg}>
                    <WsStaticImage
                      src={'/images/furniture-export/sydney.jpg'}
                      width={400}
                      height={400}
                      alt="Picture of the author"
                    />
                    <span className={supplierSliderStyle.country}>SYDNEY</span>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>

          {/* ======= mobile slider end ======== */}
        </div>
      </div>
    </section>
  );
};

export default SupplierSlider;
