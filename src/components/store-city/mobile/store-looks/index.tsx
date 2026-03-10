import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface StoreLooksProps {}
const StoreLooks: React.FC<StoreLooksProps> = () => {
  return (
    <>
      {/* svcs-store */}
      <section className={styles['store-looks-section']}>
        <div className={styles['store-looks-inner']}>
          <div className="container-1250">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <h2>Store Looks</h2>
                </div>
              </div>
            </div>
            <div className={styles['store-looks-content']}>
              <a className={styles['store-looks-card']}>
                <div className={styles['store-looks-img']}>
                  <WsStaticImage
                    src={'/images/store-looks1.png'}
                    quality={75}
                    height={232}
                    width={500}
                    alt="Store Tour"
                  />
                </div>
              </a>
              <a className={styles['store-looks-card']}>
                <div className={styles['store-looks-img']}>
                  <WsStaticImage
                    src={'/images/store-looks2.png'}
                    quality={75}
                    height={232}
                    width={500}
                    alt="Store Tour"
                  />
                </div>
              </a>
              <a className={styles['store-looks-card']}>
                <div className={styles['store-looks-img']}>
                  <WsStaticImage
                    src={'/images/store-looks3.png'}
                    quality={75}
                    height={232}
                    width={500}
                    alt="Store Tour"
                  />
                </div>
              </a>
              <div className="wdRow">
                <div className="wdCol-12">
                  <div className={styles['store-looks-btn']}>
                    <a className={`${styles['btn-primary']} btn-primary`}>
                      More Store Looks
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StoreLooks;
