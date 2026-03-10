import React from 'react';
import Link from 'next/link';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface DownloadAppProps {
  // data: React.ReactNode[];
}
const DownloadApp: React.FC<DownloadAppProps> = () => {
  return (
    <>
      <section className={styles['download-app-section']}>
        <div className={styles['download-app-inner']}>
          <div className="container-1240 px-sm-0">
            <div className="wdRow wdg-0">
              <div className="wdCol-lg-5 wdCol-6">
                <div className={styles['download-app-img']}>
                  <WsStaticImage
                    src={'/images/app-mobile.png'}
                    alt="app-mobile"
                    width={'160'}
                    height={'167'}
                    quality={75}
                  />
                </div>
              </div>
              <div className="wdCol-lg-5 wdCol-6">
                <div className={styles['download-app-content']}>
                  <h2>Better. Faster. At your fingertips.</h2>
                  <p>Download App & Win Exciting Offers</p>
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.woodenstreet"
                    target="_blank"
                    className={styles['app-img']}
                  >
                    <WsStaticImage
                      src={'/images/google-play.png'}
                      alt="google-play"
                      width={'118'}
                      height={'37'}
                      quality={75}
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

export default DownloadApp;
