import React from 'react';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Whychoose = () => {
  return (
    <>
      <div className={Style['bg-gray']}>
        <section className={Style['why-choose-section']}>
          <div className="container-1240">
            <div className={Style['section-title']}>
              <h3>Why choose furniture from WoodenStreet? </h3>
            </div>
            <ul className={Style['why-choose-list']}>
              <li>
                <div className={Style['icon-img']}>
                  <WsStaticImage
                    src={'/images/furniture-packages/icon-1.png'}
                    width={75}
                    height={75}
                    alt="Picture of the author"
                  />
                </div>
                <div className={Style['title']}>
                  <p>Affordable Prices</p>
                </div>
              </li>
              <li>
                <div className={Style['icon-img']}>
                  <WsStaticImage
                    src={'/images/furniture-packages/icon-2.png'}
                    width={75}
                    height={75}
                    alt="Picture of the author"
                  />
                </div>
                <div className={Style['title']}>
                  <p>12 Months Warranty</p>
                </div>
              </li>
              <li>
                <div className={Style['icon-img']}>
                  <WsStaticImage
                    src={'/images/furniture-packages/icon-3.png'}
                    width={75}
                    height={75}
                    alt="Picture of the author"
                  />
                </div>
                <div className={Style['title']}>
                  <p>Heart-winning Designs</p>
                </div>
              </li>
              <li>
                <div className={Style['icon-img']}>
                  <WsStaticImage
                    src={'/images/furniture-packages/icon-4.png'}
                    width={75}
                    height={75}
                    alt="Picture of the author"
                  />
                </div>
                <div className={Style['title']}>
                  <p>Free Shipping</p>
                </div>
              </li>
              <li>
                <div className={Style['icon-img']}>
                  <WsStaticImage
                    src={'/images/furniture-packages/icon-5.png'}
                    width={75}
                    height={75}
                    alt="Picture of the author"
                  />
                </div>
                <div className={Style['title']}>
                  <p>Free Assembly</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
};

export default Whychoose;
