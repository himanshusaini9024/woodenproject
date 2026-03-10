import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const DownloadApp = () => {
  return (
    <>
      <section
        className={`${Style['section-download-app-mobile']} ${Style['section-download-app-hide']}`}
      >
        <div className={Style['section-download-app-details']}>
          <div className={Style['section-download-right']}>
            <h3>Better. Faster. At your fingertips.</h3>
            <p>Download App & Win Exciting Offers</p>
            <Link
              href="https://play.google.com/store/apps/details?id=com.woodenstreet"
              target="_blank"
              className={Style['playstore-btn']}
            >
              <WsStaticImage
                src={'/images/about/google-playstore-img.png'}
                alt="Close"
                width={118}
                height={37}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default DownloadApp;
