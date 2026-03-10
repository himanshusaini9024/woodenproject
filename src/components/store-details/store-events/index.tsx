import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface StoreEventsProps {
  // data: React.ReactNode[];
}
const StoreEvents: React.FC<StoreEventsProps> = () => {
  return (
    <>
      {/* svcs-store */}
      <section className={styles['store-event-section']}>
        <div className={styles['store-event-inner']}>
          <div className="container-1250 px-sm-0">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <h2>Discover, Connect, Celebrate</h2>
                  <p>Experience In-Store Events Like Never Before</p>
                </div>
              </div>
            </div>
            <div className={styles['store-event-content']}>
              <div className="wdRow wdgx-3">
                <div className="wdCol-lg-3 wdCol-md-3 wdCol-6">
                  <div className={`${styles['store-event-card']} pt-sm-0`}>
                    <div className={styles['store-event-card-top']}>
                      <WsStaticImage
                        src={'/images/store/event-1.jpg'}
                        quality={75}
                        height={210}
                        width={295}
                        alt="furniture"
                      />
                    </div>
                    <div className={styles['store-event-card-middle']}>
                      <h4>Paint the Town - Kanakpura Store</h4>
                      <p>
                        <WsStaticImage
                          src={'/images/store/calender-icon.svg'}
                          quality={75}
                          height={23}
                          width={23}
                          alt="furniture"
                        />{' '}
                        Saturday 20 March 2024
                      </p>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-3 wdCol-md-3 wdCol-6">
                  <div className={`${styles['store-event-card']} pt-sm-0`}>
                    <div className={styles['store-event-card-top']}>
                      <WsStaticImage
                        src={'/images/store/event-2.jpg'}
                        quality={75}
                        height={210}
                        width={295}
                        alt="furniture"
                      />
                    </div>
                    <div className={styles['store-event-card-middle']}>
                      <h4>Paint the Town - HDR Store</h4>
                      <p>
                        <WsStaticImage
                          src={'/images/store/calender-icon.svg'}
                          quality={75}
                          height={23}
                          width={23}
                          alt="furniture"
                        />{' '}
                        Saturday 20 March 2024
                      </p>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-3 wdCol-md-3 wdCol-6">
                  <div
                    className={`${styles['store-event-card']} border-bottom-0`}
                  >
                    <div className={styles['store-event-card-top']}>
                      <WsStaticImage
                        src={'/images/store/event-3.jpg'}
                        quality={75}
                        height={210}
                        width={295}
                        alt="furniture"
                      />
                    </div>
                    <div className={styles['store-event-card-middle']}>
                      <h4>Paint the Town </h4>
                      <p>
                        <WsStaticImage
                          src={'/images/store/calender-icon.svg'}
                          quality={75}
                          height={23}
                          width={23}
                          alt="furniture"
                        />{' '}
                        Saturday 20 March 2024
                      </p>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-3 wdCol-md-3 wdCol-6">
                  <div
                    className={`${styles['store-event-card']} border-bottom-0`}
                  >
                    <div className={styles['store-event-card-top']}>
                      <WsStaticImage
                        src={'/images/store/event-4.jpg'}
                        quality={75}
                        height={210}
                        width={295}
                        alt="furniture"
                      />
                    </div>
                    <div className={styles['store-event-card-middle']}>
                      <h4>Paint the Town - JP Nagar Store</h4>
                      <p>
                        <WsStaticImage
                          src={'/images/store/calender-icon.svg'}
                          quality={75}
                          height={23}
                          width={23}
                          alt="furniture"
                        />{' '}
                        Saturday 20 March 2024
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdRow">
                <div className="wdCol-12">
                  <p className={styles['store-event-title']}>
                    Talk To Our Store Expert Now For Events Details
                  </p>
                  <div className={styles['svcs-store-btn']}>
                    <a className="btn btn-border">
                      {' '}
                      <WsStaticImage
                        src={'/images/store/phone.svg'}
                        quality={75}
                        height={24}
                        width={24}
                        alt="furniture"
                      />{' '}
                      +91-9314444747
                    </a>
                    <a className="btn btn-primary">View Upcoming Events</a>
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

export default StoreEvents;
