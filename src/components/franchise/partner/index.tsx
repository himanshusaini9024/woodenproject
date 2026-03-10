import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  handleModal: () => void;
}
const Partner: React.FC<Props> = ({ handleModal }) => {
  const scrollToTop = (e: any) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  return (
    <>
      <section className={Style['partner-section']}>
        <div className="container-1100">
          <div className={Style['heading']}>
            <h2>Why Partner with Us?</h2>
            <p>
              While contemplating the decision of a franchisee with us, here are
              the top reasons to take a look.
            </p>
          </div>

          <div className={Style['services-main']}>
            <div className="wdRow wdgx-3 justify-content-center">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <div className="wdRow wdg-lg-3 wdg-2">
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/1.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Fastest growing <br /> E-commerce Brand
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/2.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Territorial Exclusivity <br /> Rights to Franchisees
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div
                      className={`${Style['service-card']} ${Style['card-img-size']}`}
                    >
                      <WsStaticImage
                        src={'/images/franchise/partner/3.svg'}
                        alt="Close"
                        width={60}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Proven Franchise <br /> Model
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/4.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Low-Investment Plans <br /> with Quick Returns
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/7.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Extensive Brand <br /> Support
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/6.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Quality of <br /> Services
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/5.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Centralized <br /> Manufacturing
                      </span>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                    <div className={Style['service-card']}>
                      <WsStaticImage
                        src={'/images/franchise/partner/8.svg'}
                        alt="Close"
                        width={70}
                        height={70}
                      />
                      <span className={Style.heading}>
                        Dedicated Relationship Manager
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={Style['button-main']}>
            <Link
              href="#"
              onClick={scrollToTop}
              className={`${Style['join-btn']} btn-primary`}
            >
              Join Now
            </Link>
          </div>
          {/* Mobile register */}
          <div className={`${Style['register-main']} ${Style['button-main']}`}>
            <Link
              href="#"
              className={`${Style['join-btn']} btn-primary`}
              onClick={handleModal}
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partner;
