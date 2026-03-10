import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Happycustomer = () => {
  return (
    <>
      <section className={Style['happy-customer']}>
        <div className="container-1240">
          <div className={Style['happy-customer-inner']}>
            <div className={`wdRow  ${Style.customerRow}`}>
              <div className="wdCol-lg-6 wdCol-xl-5 wdCol-md-5 wdCol-sm-12">
                <div className={Style['happy-customer-left-text']}>
                  <div className={Style['left-img']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/happy.png'}
                      width={140}
                      height={130}
                      alt="Furniture Package"
                    />
                  </div>
                  <div className={Style['left-content']}>
                    <h2>Customers</h2>
                    <p>
                      Check out how our furniture transformed our customer's
                      interiors
                    </p>
                    <Link href="/" className={Style['view-all-btn']}>
                      View All Reviews
                    </Link>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-6 wdCol-xl-7 wdCol-md-7 wdCol-sm-12">
                <div className={Style['vedio-img']}>
                  <Link href="/">
                    <WsStaticImage
                      src={'/images/furniture-packages/video.jpg'}
                      width={694}
                      height={445}
                      alt="Furniture Package"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Happycustomer;
