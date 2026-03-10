import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface StoreEventsProps {
  // data: React.ReactNode[];
}
const StoreEvents: React.FC<StoreEventsProps> = () => {
  const storeEventsJson = {
    title: 'Discover, Connect, Celebrate',
    subtitle: 'Experience In-Store Events Like Never Before',
    contactNo: '+91-9314444747',
    events: [
      {
        title: 'Paint the Town - Kanakpura Store',
        imgSrc: '/images/store/event-1.jpg',
        alt: 'furniture',
        time: 'Saturday 20 March 2024',
      },
      {
        title: 'Paint the Town - HDR Store',
        imgSrc: '/images/store/event-2.jpg',
        alt: 'furniture',
        time: 'Saturday 20 March 2024',
      },
      {
        title: 'Paint the Town',
        imgSrc: '/images/store/event-3.jpg',
        alt: 'furniture',
        time: 'Saturday 20 March 2024',
      },
      {
        title: 'Paint the Town - JP Nagar Store',
        imgSrc: '/images/store/event-4.jpg',
        alt: 'furniture',
        time: 'Saturday 20 March 2024',
      },
    ],
  };
  return (
    <>
      {/* svcs-store */}
      <section className={styles['store-event-section']}>
        <div className={styles['store-event-inner']}>
          <div className="container-1250 px-sm-0">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <div className={styles['headingTitle']}>
                    {storeEventsJson.title}
                  </div>
                  <p>{storeEventsJson.subtitle}</p>
                </div>
              </div>
            </div>
            <div className={styles['store-event-content']}>
              <div className="wdRow wdgx-3">
                {storeEventsJson.events.map((event, i) => (
                  <div
                    className={`${styles['grid-col']} wdCol-lg-3 wdCol-md-3 wdCol-6`}
                    key={i}
                  >
                    <div className={`${styles['store-event-card']} pt-sm-0`}>
                      <div className={styles['store-event-card-top']}>
                        <figure>
                          <WsStaticImage
                            src={event.imgSrc}
                            quality={75}
                            height={210}
                            width={295}
                            alt={event.alt}
                          />
                        </figure>
                      </div>
                      <div className={styles['store-event-card-middle']}>
                        <div className={styles['store-event-card-title']}>
                          {event.title}
                        </div>
                        <p>
                          <WsStaticImage
                            src={'/images/store/calender-icon.svg'}
                            quality={75}
                            height={23}
                            width={23}
                            alt="furniture"
                          />{' '}
                          {event.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="wdRow">
                <div className="wdCol-12">
                  <p className={styles['store-event-title']}>
                    Talk To Our Store Expert Now For Events Details
                  </p>
                  <div className={styles['svcs-store-btn']}>
                    <Link
                      href={`tel:${storeEventsJson.contactNo}`}
                      className={`${styles['btn-border']} btn btn-border`}
                    >
                      <WsStaticImage
                        src={'/images/store/whatsapp-btn.svg'}
                        quality={75}
                        height={23}
                        width={23}
                        alt="furniture"
                      />
                      <WsStaticImage
                        src={'/images/store/phone-store.svg'}
                        quality={75}
                        height={24}
                        width={24}
                        alt="furniture"
                      />{' '}
                      {storeEventsJson.contactNo}
                    </Link>
                    <a className={`${styles['btn-primary']} btn btn-primary`}>
                      View Upcoming Events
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

export default StoreEvents;
