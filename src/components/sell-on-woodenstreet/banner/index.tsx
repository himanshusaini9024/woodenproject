import React from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
interface Props {
  handleSell: () => void;
}
const Banner: React.FC<Props> = ({ handleSell }) => {
  return (
    <>
      {/* Banner Desktop */}
      <section className={Style['sellon-banner-section']}>
        <div className="container-1300">
          <div className={Style['sellon-banner']}>
            <div className={Style['wrapper']}>
              <div className={Style['banner-box']}>
                <span> Quick, Simple & Profitable</span>
                <h1 className={Style['heading']}>Sell on Wooden Street</h1>
                <p>
                  Expand your business with our leading platform and sell your
                  products to a larger market
                </p>
                <Link
                  href="/"
                  onClick={handleSell}
                  className={`${Style['btn-selling']} ${Style['custom-scroll-bottom']}`}
                >
                  START SELLING
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Mobile */}

      <section className={Style['sellon-banner-mobile']}>
        <div className="container">
          <div className={Style['sellon-banner']}>
            <div className={Style['wrapper']}>
              <div className={Style['banner-box']}>
                <span> Quick, Simple & Profitable</span>
                <h1 className={Style['heading']}>Sell on Wooden Street</h1>
                <p>
                  Expand your business with our leading platform and sell your
                  products to a larger market
                </p>
                <Link
                  href="/"
                  onClick={handleSell}
                  className={`${Style['btn-selling']} ${Style['custom-scroll-bottom']}`}
                >
                  START SELLING
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
