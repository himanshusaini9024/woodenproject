import React from 'react';
import sofashopStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Sofashopmobile = () => {
  return (
    <>
      <section
        className={`${sofashopStyle['categories-section']} ${sofashopStyle['sofasize-section']} ${sofashopStyle['sofashop-section']}`}
      >
        <div className="container-1240 px-sm-0">
          <div className={sofashopStyle['section-title']}>
            <h2>Shop Sofas By Material</h2>
            <p>
              When buying sofa set in India, the material plays a crucial role
              in determining the overall look, feel, and durability of sofa
              furniture. Various sofa materials offer different levels of
              comfort, and durability.
            </p>
          </div>

          <div className={sofashopStyle['category-mobile']}>
            <div
              className={`${sofashopStyle['categories-inner']} ${sofashopStyle['']}`}
            >
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Fabric Sofas</h6>
                    <p>From ₹10,413 | 500+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img2.png'}
                      width={206}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Wooden Sofas</h6>
                    <p>From ₹14,599 | 280+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Leather Sofas</h6>
                    <p>From ₹26,177 | 40+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Modular Sofa</h6>
                    <p>From ₹28,349 | 20+ Options</p>
                  </div>
                </a>
              </div>
            </div>
            <div
              className={`${sofashopStyle['categories-inner']} ${sofashopStyle['']}`}
            >
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Fabric Sofas</h6>
                    <p>From ₹10,413 | 500+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img2.png'}
                      width={206}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Wooden Sofas</h6>
                    <p>From ₹14,599 | 280+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Leather Sofas</h6>
                    <p>From ₹26,177 | 40+ Options</p>
                  </div>
                </a>
              </div>
              <div className={sofashopStyle['categories-card']}>
                <a>
                  <div className={sofashopStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/soafshop-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofashopStyle['categories-card-text']}>
                    <h6>Modular Sofa</h6>
                    <p>From ₹28,349 | 20+ Options</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Sofashopmobile;
