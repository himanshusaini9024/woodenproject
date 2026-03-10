import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  handleModal: () => void;
}
const HomeSolution: React.FC<Props> = ({ handleModal }) => {
  const scrollToTop = (e: any) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  return (
    <>
      <section className={Style['homesolution-section']}>
        <div className="container-1200">
          <div className={Style['heading']}>
            <h2>A One-Stop Destination for Your Complete Home Solutions</h2>
          </div>

          <div className={Style['services-main']}>
            <div className="wdRow wdgx-lg-3 wdgx-2">
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link
                  href="/"
                  onClick={(e: any) => {
                    e.preventDefault();
                  }}
                  className={Style['service-card']}
                >
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/1.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Wooden Furniture</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link
                  href="/"
                  onClick={(e: any) => {
                    e.preventDefault();
                  }}
                  className={Style['service-card']}
                >
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/2.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Fabric Furniture</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link
                  href="/modular-furniture"
                  className={Style['service-card']}
                >
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/3.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Modular Furniture</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link href="/Dining-Table" className={Style['service-card']}>
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/4.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Dining Table</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link
                  href="/lamps-and-lighting"
                  className={Style['service-card']}
                >
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/5.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Lamps & Lighting</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link
                  href="/rugs-and-carpets"
                  className={Style['service-card']}
                >
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/6.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Carpets & Rugs</p>
                </Link>
              </div>
              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link href="/home-decors" className={Style['service-card']}>
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/7.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Home Decor</p>
                </Link>
              </div>

              <div className="wdCol-lg-3 wdCol-md-4 wdCol-sm-4 wdCol-6">
                <Link href="/home-furnishing" className={Style['service-card']}>
                  <div className={Style['img-main']}>
                    <WsStaticImage
                      src={'/images/franchise/solution/8.jpg'}
                      alt="Layout"
                      width={280}
                      height={166}
                    />
                  </div>
                  <p>Home Furnishings</p>
                </Link>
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

export default HomeSolution;
