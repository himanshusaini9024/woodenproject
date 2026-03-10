import React from 'react';
import Style from './style.module.scss';
import ReactBeforeSliderComponent from 'react-before-after-slider-component';
import 'react-before-after-slider-component/dist/build.css';
import WsStaticImage from '@/components/common/WsStaticImage';

const FIRST_IMAGE = {
  imageUrl: '/images/custome-furniture/Image_1.jpg',
};
const SECOND_IMAGE = {
  imageUrl: '/images/custome-furniture/Image_2.jpg',
};
const CustomeMade = () => {
  return (
    <>
      <section className={Style['section-custome-made']}>
        <div className="container-1240">
          <div className={Style['custome-made-details']}>
            <div className={`wdRow  ${Style.customerRow}`}>
              <div className="wdCol-lg-5 wdCol-md-4 ">
                <div className={Style['custome-made-list']}>
                  <div className={Style['title']}>
                    <span>The ID Difference</span>
                    <h2>Custom made, not Pre-made</h2>
                  </div>
                  <ul className={Style['left-list']}>
                    <li>
                      <span className={Style['active']}>
                        <WsStaticImage
                          src={
                            '/images/custome-furniture/custome-made-icon1.svg'
                          }
                          alt="Picture of the author"
                          width={29}
                          height={18}
                        />
                      </span>
                      <h3>100+ Collections</h3>
                    </li>
                    <li>
                      <span>
                        <WsStaticImage
                          src={
                            '/images/custome-furniture/custome-made-icon2.svg'
                          }
                          alt="Picture of the author"
                          width={29}
                          height={18}
                        />
                      </span>
                      <h3>50+ Fabrics</h3>
                    </li>
                    <li>
                      <span>
                        <WsStaticImage
                          src={
                            '/images/custome-furniture/custome-made-icon3.svg'
                          }
                          alt="Picture of the author"
                          width={29}
                          height={18}
                        />
                      </span>
                      <h3>10+ Sofa Legs</h3>
                    </li>
                    <li>
                      <span>
                        <WsStaticImage
                          src={
                            '/images/custome-furniture/custome-made-icon4.svg'
                          }
                          alt="Picture of the author"
                          width={29}
                          height={18}
                        />
                      </span>
                      <h3>Length & Size</h3>
                    </li>
                    <li>
                      <span>
                        <WsStaticImage
                          src={
                            '/images/custome-furniture/custome-made-icon5.svg'
                          }
                          alt="Picture of the author"
                          width={29}
                          height={18}
                        />
                      </span>
                      <h3>Seat Cushions</h3>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="wdCol-lg-7 wdCol-md-8">
                <div className={Style['right-content']}>
                  <div className={Style['sofa-img']}>
                    <ReactBeforeSliderComponent
                      firstImage={FIRST_IMAGE}
                      secondImage={SECOND_IMAGE}
                    />
                  </div>
                  <ul>
                    <li>
                      Osbert 3 Seater Curved <span> (Velvet, Salmon Pink)</span>
                    </li>
                    <li>
                      Osbert 3 Seater Curved Sofa{' '}
                      <span> (Velvet, Indigo Blue)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomeMade;
