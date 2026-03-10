// HelpBuying.tsx
import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';

interface BuyingGuideVideoProps {
  items?: any;
}

const BuyingGuideVideo: React.FC<BuyingGuideVideoProps> = ({ items }) => {
  return (
    <div
      className={`container mx-auto ${styles['newarrivals']} ${styles['buying-guide']}`}
      style={{ marginTop: 0, borderTop: '1px solid #f5f5f5' }}
    >
      <div className={styles['decorHeading']} style={{ color: '#E27A34' }}>
        <svg
          width="47"
          height="46"
          viewBox="0 0 47 46"
          fill="none"
          className='inline-block'
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M23.6128 39.6289C32.9927 39.6289 40.5966 32.0249 40.5966 22.645C40.5966 13.2651 32.9927 5.66113 23.6128 5.66113C14.2328 5.66113 6.62891 13.2651 6.62891 22.645C6.62891 32.0249 14.2328 39.6289 23.6128 39.6289Z"
            stroke="#E27A34"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.6128 33.4062C24.4751 33.4062 25.1743 32.7071 25.1743 31.8447C25.1743 30.9823 24.4751 30.2832 23.6128 30.2832C22.7504 30.2832 22.0513 30.9823 22.0513 31.8447C22.0513 32.7071 22.7504 33.4062 23.6128 33.4062Z"
            fill="#E27A34"
            stroke="#E27A34"
          />
          <path
            d="M23.6129 26.8912V25.4759C24.7326 25.4759 25.8272 25.1439 26.7582 24.5218C27.6892 23.8997 28.4148 23.0156 28.8433 21.9811C29.2718 20.9466 29.3839 19.8083 29.1655 18.7102C28.947 17.612 28.4078 16.6032 27.6161 15.8115C26.8243 15.0197 25.8156 14.4805 24.7174 14.2621C23.6192 14.0437 22.4809 14.1558 21.4465 14.5843C20.412 15.0128 19.5278 15.7384 18.9058 16.6694C18.2837 17.6004 17.9517 18.6949 17.9517 19.8146"
            stroke="#E27A34"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Need Help Buying
      </div>
      <div className={styles['flex-banner']}>
        {items.items.map((guide: any, index: any) => (
          <div key={index} className={styles['guide-block']}>
            <figure className={styles['iframe-container']}>
              <iframe
                width="100%"
                height="100%"
                className={styles['lazy2']}
                src={`https://www.youtube.com/embed/${guide.video}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                // loading="lazy"
              ></iframe>
            </figure>
            <Link href={guide.href} className={styles['guide-link']}>
              {guide.title}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyingGuideVideo;
