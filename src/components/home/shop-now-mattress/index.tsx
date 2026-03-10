import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { getRequestedSettings } from '@/store/features/commonSlice';
import { getSettingByKeyValue, updateImageVersion } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ShopNowProps {
  data: any;
}
const imageBaseS3Url = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;
const ShopNowMattress: React.FC<ShopNowProps> = ({ data }) => {
  const requestedSettings = useSelector(getRequestedSettings);
  const imgVer = getSettingByKeyValue(requestedSettings, 'config_imgvrsn');
  data.items = updateImageVersion(data?.items, 'v', imgVer);
  return (
    <>
      <section className={styles.mettresssection}>
        <div className="home-container-1600">
          <div className={styles.mettressinner}>
            <Link
              href="/mattress-online"
              className={`${styles['mettressimg']} ${styles['mettressimg-off']}`}
            >
              <WsStaticImage
                src={'/images/home-new1/new-mattress-banner.jpg'}
                alt="Mattress"
                title="Mattress"
                width={895}
                height={410}
                // loading="lazy"
                quality={75}
              />
            </Link>
            <Link href="/home-temple" className={styles.mettressimg}>
              <Image
                src={
                  imageBaseS3Url +
                  '/images/home-new1/recliner-banner.jpg?v=' +
                  imgVer
                }
                alt="Recliners"
                title="Recliners"
                width={895}
                height={410}
                // loading="lazy"
                quality={100}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopNowMattress;
