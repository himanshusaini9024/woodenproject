import React from 'react';
import styles from './style.module.scss';

interface StoreBannerProps {
  // data: React.ReactNode[];
}

const imageBaseS3Url = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;
const StoreBanner: React.FC<StoreBannerProps> = () => {
  return (
    <>
      {/* cust-banner */}
      <section
        className={styles['store-section']}
        style={{
          backgroundImage: `url(${imageBaseS3Url}/images/store/store-banner.png)`,
        }}
      ></section>
    </>
  );
};

export default StoreBanner;
