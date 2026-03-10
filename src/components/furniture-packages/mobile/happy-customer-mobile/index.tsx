import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Happycustomermobile = () => {
  return (
    <>
      <section className={Style['happy-customer']}>
        <div className="container-1240">
          <div className={Style['happy-customer-inner']}>
            <div className={`wdRow  ${Style.customerRow}`}>
              <div className=" wdCol-sm-12">
                <div className={Style['happy-customer-left-text']}>
                  <div className={Style['left-content']}>
                    <h2>Happy Customers</h2>
                    <p>
                      Check out how our furniture transformed our customer's
                      interiors
                    </p>
                  </div>
                </div>
              </div>
              <div className=" wdCol-sm-12">
                <div className={Style['vedio-img']}>
                  <Link href="/" className={Style['vedio-image-btm']}>
                    <WsStaticImage
                      src={'/images/furniture-packages/video.jpg'}
                      width={300}
                      height={192}
                      alt="Furniture Package"
                    />
                  </Link>
                  <Link href="/" className={Style['view-all-btn']}>
                    View All Reviews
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

export default Happycustomermobile;
