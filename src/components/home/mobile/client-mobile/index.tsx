import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ClientMobileProps {
  // data: React.ReactNode[];
}

const ClientMobile: React.FC<ClientMobileProps> = () => {
  const clientData = [
    {
      image: '/images/client/media-7.jpg',
    },
    {
      image: '/images/client/media-2.jpg',
    },
    {
      image: '/images/client/media-3.jpg',
    },
    {
      image: '/images/client/media-4.jpg',
    },
    {
      image: '/images/client/media-5.jpg',
    },
    {
      image: '/images/client/media-6.jpg',
    },
  ];

  return (
    <>
      <section className={styles.clientmobsection}>
        <div className="container-1200 px-sm-0">
          <div className={styles.clientinner}>
            {clientData.map((client, i) => (
              <span className={`${styles['client-slider']}`} key={i}>
                <Link href="/media" className={styles.clientcardimg}>
                  <WsStaticImage
                    src={client.image}
                    alt="media"
                    width={400}
                    height={60}
                    quality={75}
                    // loading="lazy"
                  />
                </Link>
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientMobile;
