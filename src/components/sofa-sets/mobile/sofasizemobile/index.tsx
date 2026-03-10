import React from 'react';
import sofasizeStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Sofasizemobile = () => {
  return (
    <>
      <section
        className={`${sofasizeStyle['categories-section']} ${sofasizeStyle['sofasize-section']} `}
      >
        <div className="container-1240 px-sm-0">
          <div className={sofasizeStyle['section-title']}>
            <h2>Shop Sofa Set By Size</h2>
            <p>
              While sofa set online shopping, its important to consider the sofa
              size that best fits your living space. You can find a royal sofa
              set according to seat capacity that fits well in your living area.
            </p>
          </div>

          <div className={sofasizeStyle['categories-inner-mobile']}>
            <div className={sofasizeStyle['categories-inner']}>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>L Shape Sofa</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img2.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>3+1+1 Sofa Sets</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>5 Seater Sofa Set</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>3 Seater Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
            </div>
            <div className={sofasizeStyle['categories-inner']}>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>L Shape Sofa</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img2.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>3+1+1 Sofa Sets</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>5 Seater Sofa Set</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofasizeStyle['categories-card']}>
                <a>
                  <div className={sofasizeStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofasize-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofasizeStyle['categories-card-text']}>
                    <h6>3 Seater Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`${sofasizeStyle['categ-banner-section']}  `}>
        <div className="container-1240 px-sm-0">
          <div className={sofasizeStyle['offer-img']}>
            <WsStaticImage
              src={'/images/sofa-sets/offer-banner.png'}
              width={1240}
              height={140}
              alt="Picture of the author"
              className={sofasizeStyle['desktop-img']}
            />
            <WsStaticImage
              src={'/images/sofa-sets/Offer-mobile-banner-sofa.png'}
              width={1240}
              height={140}
              alt="Picture of the author"
              className={sofasizeStyle['mobile-img']}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Sofasizemobile;
