import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface InfoBannerProps {
  data?: React.ReactNode[];
}
const InfoBanner: React.FC<InfoBannerProps> = () => {
  return (
    <>
      <div className={styles.categorynemu}>
        <div className="container-1200">
          <ul className={styles.catgnemulist}>
            <li>
              <a>Home</a>
            </li>
            <li>
              <a className={styles.active}>Sofa Set</a>
            </li>
          </ul>
        </div>
      </div>
      <section className={styles.sofabannersection}>
        <div className={styles.sofabannerinner}>
          <div className="container-fluid">
            <div className="wdRow">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <a className={styles.sofabannerimg}>
                  <WsStaticImage
                    src={'/images/categories/sofa-set-banner.jpg'}
                    alt="Mattress"
                    title="Mattress"
                    width={895}
                    height={410}
                    // loading="lazy"
                    quality={75}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default InfoBanner;
