import React from 'react';
import Link from 'next/link';
import aboutStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Downloadapp = () => {
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section
          className={`${aboutStyle['section-download-app-mobile']} ${aboutStyle['section-download-app-hide']}`}
        >
          <div className={aboutStyle['section-download-app-details']}>
            <div className={aboutStyle['section-download-left']}>
              <div className={aboutStyle['mobile-img']}>
                {/* <img src="images/mobile-img.png" alt=""/> */}
              </div>
            </div>
            <div className={aboutStyle['section-download-right']}>
              <h3>Better. Faster. At your fingertips.</h3>
              <p>Download App & Win Exciting Offers</p>
              <Link
                href="https://play.google.com/store/apps/details?id=com.woodenstreet"
                target="_blank"
                className={aboutStyle['playstore-btn']}
              >
                <WsStaticImage
                  src="images/sofa-sets/google-playstore-img.png"
                  alt=""
                  width={100}
                  height={100}
                  quality={75}
                  // loading="lazy"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Downloadapp;
