import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const LuxuryElegance = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section className={careerStyle.sectionLuxuryElegance}>
        <div className="container-1200">
          <div className={careerStyle.LuxuryEleganceDetails}>
            <div className={careerStyle.LuxuryEleganceWid}>
              <div className={careerStyle.LuxuryEleganceTitle}>
                <h2 className={careerStyle.LuxuryEleganceTitleDesk}>
                  Our People Are Our Brand
                </h2>
                <h2 className={careerStyle.LuxuryEleganceTitleMobile}>
                  Be Part of a Passionate Furniture Family
                </h2>

                <p className={careerStyle.LuxuryEleganceDesk}>
                  At WoodenStreet, we believe our people are the heart & soul of
                  our brand. Our team, with their exceptional craftsmanship and
                  creative vision, brings our brand to LIFE.
                </p>
              </div>
              <div className={careerStyle.LuxuryEleganceBottom}>
                <div className={careerStyle.LuxuryEleganceBottomBox}>
                  <div className={careerStyle.LuxuryEleganceBottomImg}>
                    <WsStaticImage
                      src={'/images/about/store-icon.svg'}
                      alt="Experience Store Icon"
                      width={58}
                      height={46}
                    />
                  </div>
                  <div className={careerStyle.LuxuryEleganceBottomCount}>
                    <h2>
                      95<span>+</span>
                    </h2>
                    <p>Experience Store Across India</p>
                  </div>
                </div>
                <div className={careerStyle.LuxuryEleganceBottomBox}>
                  <div className={careerStyle.LuxuryEleganceBottomImg}>
                    <WsStaticImage
                      src={'/images/about/rating-thumb.svg'}
                      alt="Rating Thumb Icon"
                      width={58}
                      height={46}
                    />
                  </div>
                  <div className={careerStyle.LuxuryEleganceBottomCount}>
                    <h2>
                      10 Lakh<span>+</span>
                    </h2>
                    <p>Satisfied Customer</p>
                  </div>
                </div>
                <div className={careerStyle.LuxuryEleganceBottomBox}>
                  <div className={careerStyle.LuxuryEleganceBottomImg}>
                    <WsStaticImage
                      src={'/images/about/truck-icon.svg'}
                      alt="Delivery Centers Icon"
                      width={58}
                      height={46}
                    />
                  </div>
                  <div className={careerStyle.LuxuryEleganceBottomCount}>
                    <h2>
                      300<span>+</span>
                    </h2>
                    <p>Delivery Centers Across India</p>
                  </div>
                </div>
                <div className={careerStyle.LuxuryEleganceBottomBox}>
                  <div className={careerStyle.LuxuryEleganceBottomImg}>
                    <WsStaticImage
                      src={'/images/about/store-icon.svg'}
                      alt="R&D Facilities Icon"
                      width={58}
                      height={46}
                    />
                  </div>
                  <div className={careerStyle.LuxuryEleganceBottomCount}>
                    <h2>10 Lakh Sq. ft.</h2>
                    <p>R&D Facilities Spread Across India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LuxuryElegance;
