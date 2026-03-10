import React from 'react';
import Image from 'next/image';
import sofapriceStyle from './style.module.scss';
const Sofaprice = () => {
  return (
    <>
      <section
        className={`${sofapriceStyle['categories-section']} ${sofapriceStyle['sofasize-section']} ${sofapriceStyle['sofaprice-section']}`}
      >
        <div className="container-1240 px-sm-0">
          <div className={sofapriceStyle['section-title']}>
            <h2>Sofa Set Price That Fits In Budget</h2>
            <p>
              When buying sofa set in India, the material plays a crucial role
              in determining the overall look, feel, and durability of sofa
              furniture. Various sofa materials offer different levels of
              comfort, and durability.
            </p>
          </div>
          <div
            className={`${sofapriceStyle['categories-inner']}  ${sofapriceStyle['categories-inner-desktop']}`}
          >
            <div className={sofapriceStyle['categories-card']}>
              <a>
                <div className={sofapriceStyle['categories-card-img']}>
                  <Image
                    src={'/images/sofa-sets/sofaprice-img1.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={sofapriceStyle['categories-card-text']}>
                  <h6>Sofa Set Under 10000</h6>
                </div>
              </a>
            </div>
            <div className={sofapriceStyle['categories-card']}>
              <a>
                <div className={sofapriceStyle['categories-card-img']}>
                  <Image
                    src={'/images/sofa-sets/sofaprice-img2.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={sofapriceStyle['categories-card-text']}>
                  <h6>Sofa Set Under 25000</h6>
                </div>
              </a>
            </div>
            <div className={sofapriceStyle['categories-card']}>
              <a>
                <div className={sofapriceStyle['categories-card-img']}>
                  <Image
                    src={'/images/sofa-sets/sofaprice-img3.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={sofapriceStyle['categories-card-text']}>
                  <h6>Sofa Set Under 40000</h6>
                </div>
              </a>
            </div>
            <div className={sofapriceStyle['categories-card']}>
              <a>
                <div className={sofapriceStyle['categories-card-img']}>
                  <Image
                    src={'/images/sofa-sets/sofaprice-img4.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={sofapriceStyle['categories-card-text']}>
                  <h6>All Sofas</h6>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Sofaprice;
