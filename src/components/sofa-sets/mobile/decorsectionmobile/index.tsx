import React from 'react';
import decorsectionStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Decorsectionmobile = () => {
  return (
    <>
      <section
        className={`${decorsectionStyle['categories-section']} ${decorsectionStyle['sofasize-section']} ${decorsectionStyle['decor-section']}`}
      >
        <div className="container-1240 px-sm-0">
          <div className={decorsectionStyle['section-title']}>
            <h2>Accessorize Your Sofa Sets</h2>
            <p>Make Your Space Feel Collected & Connected</p>
          </div>

          <div className={decorsectionStyle['decor-mobile']}>
            <div className={decorsectionStyle['categories-inner']}>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Fabric</h6>
                    <p>From ₹399</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img2.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Covers</h6>
                    <p>From ₹699</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img3.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Cushion Covers</h6>
                    <p>From ₹199</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img4.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Pillows</h6>
                    <p>From ₹500</p>
                  </div>
                </a>
              </div>
            </div>
            <div className={decorsectionStyle['categories-inner']}>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Fabric</h6>
                    <p>From ₹399</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img2.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Covers</h6>
                    <p>From ₹699</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img3.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Cushion Covers</h6>
                    <p>From ₹199</p>
                  </div>
                </a>
              </div>
              <div className={decorsectionStyle['categories-card']}>
                <a>
                  <div className={decorsectionStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/decor-img4.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={decorsectionStyle['categories-card-text']}>
                    <h6>Sofa Pillows</h6>
                    <p>From ₹500</p>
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

export default Decorsectionmobile;
