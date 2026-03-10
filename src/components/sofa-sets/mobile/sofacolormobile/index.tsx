import React from 'react';
import sofacolorStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Sofacolormobile = () => {
  return (
    <>
      <section
        className={`${sofacolorStyle['categories-section']} ${sofacolorStyle['sofasize-section']} ${sofacolorStyle['sofacolor-section']}`}
      >
        <div className="container-1240 px-sm-0">
          <div className={sofacolorStyle['section-title']}>
            <h2>Explore Sofa Set by Color</h2>
            <p>
              Color sets the whole mood of the home. So, while choosing bedroom
              or living room sofa set , the rightchoice of color is must.
              Explore from wide range of sofa color options to complement your
              living decor.
            </p>
          </div>

          <div className={sofacolorStyle['categories-inner-mobile']}>
            <div className={sofacolorStyle['categories-inner']}>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Grey Sofa Set</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img2.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Red Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Green Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Blue Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
            </div>

            <div className={sofacolorStyle['categories-inner']}>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img1.png'}
                      width={300}
                      height={247}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Grey Sofa Set</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img2.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Red Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img3.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Green Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
                  </div>
                </a>
              </div>
              <div className={sofacolorStyle['categories-card']}>
                <a>
                  <div className={sofacolorStyle['categories-card-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/sofacolor-img4.png'}
                      width={206}
                      height={168}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={sofacolorStyle['categories-card-text']}>
                    <h6>Blue Sofas</h6>
                    <p>Starting From ₹ 1,200</p>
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

export default Sofacolormobile;
