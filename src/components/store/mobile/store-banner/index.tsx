
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import styles from './style.module.scss';
import Fixdirection from '../fixdirection/Fixdirection';
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);

interface StoreBannermobileProps {
  // data: React.ReactNode[];
}

const imageBaseS3Url = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;
const StoreBannermobile: React.FC<StoreBannermobileProps> = () => {
  const bannerJson = {
    title: 'Woodenstreet',
    subtitle: 'Experience Stores',
    description: 'Store Timing 10 AM to 9 PM',
  };
  const [isModalOpen, setToggle] = useState(false);
  const handleModal = (e?: any) => {
    e?.preventDefault();
    setToggle(!isModalOpen);
  };
  return (
    <>
      {/* cust-banner */}
      <section
        className={styles['store-section']}
        style={{
          backgroundImage: `url(${imageBaseS3Url}/images/store/store-banner-m.jpg)`,
        }}
      >
        <div className={styles['store-banner-content']}>
          <h1 className={styles.heading}>
            {bannerJson.title} <br />
            <b className={styles.subtitle}> {bannerJson.subtitle}</b>
          </h1>
          <p>{bannerJson.description}</p>
        </div>
      </section>
      <Fixdirection />
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default StoreBannermobile;
