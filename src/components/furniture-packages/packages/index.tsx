import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Packages = () => {
  return (
    <>
      <section className={Style['section-packages']}>
        <div className="container-1240">
          <div className={Style['section-title']}>
            <h2>Furniture Packages</h2>
            <p>
              If you get board from the old one and want to refurnish your home
              then choose the best Furniture packages according to your need.
              hold a full-fledged direction towards an astounding interior that
              is dazzling in appeal and completely dutiful. There is furniture
              for every place from the entrance till the exit. Skim through the
              crazy four furniture packages only at Wooden Street.
            </p>
          </div>
          <div className={Style['packages-details']}>
            <ul>
              <li>
                <div className={Style['packages-column']}>
                  <div className={Style['packages-img']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/classic-package.jpg'}
                      width={322}
                      height={250}
                      alt="Furniture Package"
                    />
                  </div>
                  <div className={Style['packages-text']}>
                    <h2>Classic</h2>
                    <p>Furniture Package</p>
                    <small>From</small>
                    <h3>₹ 1,21,000</h3>
                    <Link href="/" className={Style['view-details']}>
                      View Details
                    </Link>
                  </div>
                </div>
              </li>
              <li>
                <div className={Style['packages-column']}>
                  <div className={Style['packages-img']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/deluxe-package.jpg'}
                      width={322}
                      height={250}
                      alt="Furniture Package"
                    />
                  </div>
                  <div className={Style['packages-text']}>
                    <h2>Deluxe</h2>
                    <p>Furniture Package</p>
                    <small>From</small>
                    <h3>₹ 1,75,000</h3>
                    <Link href="/" className={Style['view-details']}>
                      View Details
                    </Link>
                  </div>
                </div>
              </li>
              <li>
                <div className={Style['packages-column']}>
                  <div className={Style['packages-img']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/superior-package.jpg'}
                      width={322}
                      height={250}
                      alt="Furniture Package"
                    />
                  </div>
                  <div className={Style['packages-text']}>
                    <h2>Superior</h2>
                    <p>Furniture Package</p>
                    <small>From</small>
                    <h3>₹ 1,90,000</h3>
                    <Link href="/" className={Style['view-details']}>
                      View Details
                    </Link>
                  </div>
                </div>
              </li>
              <li>
                <div className={Style['packages-column']}>
                  <div className={Style['packages-img']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/luxury-package.jpg'}
                      width={322}
                      height={250}
                      alt="Furniture Package"
                    />
                  </div>
                  <div className={Style['packages-text']}>
                    <h2>Luxury</h2>
                    <p>Furniture Package</p>
                    <small>From</small>
                    <h3>₹ 2,18,000</h3>
                    <Link href="/" className={Style['view-details']}>
                      View Details
                    </Link>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Packages;
