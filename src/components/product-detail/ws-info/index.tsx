// WSInfoSection.tsx

import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss'; // Import CSS module

const ManufacturingGallery = dynamic(() => import('./ManufacturingGallery'));
const PackagingGallery = dynamic(() => import('./PackagingGallery'));
const StoresGallery = dynamic(() => import('./StoresGallery'));
const ExhibitionGallery = dynamic(() => import('./ExhibitionGallery'));
const AwardsGallery = dynamic(() => import('./AwardsGallery'));
const OfficeGallery = dynamic(() => import('./OfficeGallery'));
interface WSInfoSectionProps {
  showHeader?: boolean;
  mainClass?: string;
  containerClass?: string;
}
const WSInfoSection: React.FC<WSInfoSectionProps> = ({
  showHeader = true,
  mainClass = '',
  containerClass = 'container-fluid',
}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [activeTab, setActiveTab] = useState<string>('Manufacturing');

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);


  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <section
      id="wsInfoSection"
      className={`${styles['wscompany-wrpr']} ${mainClass ? styles[mainClass] : ''} `}
    >
      <div className={`${containerClass} mt-10 px-sm-0`}>
        {showHeader && (!isMounted || !isMobile) && (
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles['wscompany-heading']}>
                <div className={`${styles['heading-product']} capitalize`}>
                  know more about woodenStreet{' '}
                </div>
              </div>
            </div>
          </div>
        )}

        <ul className={`${styles['grid-list']} !shadow rounded-t`}>
          <li
            className={`${styles['ws-grid']} ${styles['Manufacturing-li']} ${activeTab === 'Manufacturing' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Manufacturing')}
          >
            Manufacturing Units
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Overviews-li']} ${activeTab === 'Overviews' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Overviews')}
          >
            Our Offices
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Packaging-li']} ${activeTab === 'Packaging' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Packaging')}
          >
            Logistics & Warehouses
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Stores-li']} ${activeTab === 'Stores' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Stores')}
          >
            Experience Stores
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Exhibition-li']} ${activeTab === 'Exhibition' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Exhibition')}
          >
            Exhibitions & Events
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Awards-li']} ${activeTab === 'Awards' ? styles.active : ''} border-none !text-base`}
            onClick={() => handleTabClick('Awards')}
          >
            Awards & Recognitions
          </li>
        </ul>
        <div className={styles['company-sliderwrpr']}>
          <div className={styles['wsSlider']}>
            <div
              className={`${styles['content-wrpr']} ${styles.Overviews} ${activeTab === 'Overviews' ? styles.show : ''}`}
            >
              <OfficeGallery />
            </div>
            <div
              className={`${styles['content-wrpr']} ${styles.Manufacturing} ${activeTab === 'Manufacturing' ? styles.show : ''}`}
            >
              <ManufacturingGallery />
            </div>
            <div
              className={`${styles['content-wrpr']} ${styles.Packaging} ${activeTab === 'Packaging' ? styles.show : ''}`}
            >
              <PackagingGallery />
            </div>
            <div
              className={`${styles['content-wrpr']} ${styles.Stores} ${activeTab === 'Stores' ? styles.show : ''}`}
            >
              <StoresGallery />
            </div>
            <div
              className={`${styles['content-wrpr']} ${styles.Exhibition} ${activeTab === 'Exhibition' ? styles.show : ''}`}
            >
              <ExhibitionGallery />
            </div>
            <div
              className={`${styles['content-wrpr']} ${styles.Awards} ${activeTab === 'Awards' ? styles.show : ''}`}
            >
              <AwardsGallery />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WSInfoSection;
