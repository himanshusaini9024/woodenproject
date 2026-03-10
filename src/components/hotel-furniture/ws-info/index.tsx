// WSInfoSection.tsx

import React, { useState } from 'react';
import styles from './style.module.scss'; // Import CSS module
import dynamic from 'next/dynamic';

const ManufacturingGallery = dynamic(() => import('./ManufacturingGallery'));
const PackagingGallery = dynamic(() => import('./PackagingGallery'));
const StoresGallery = dynamic(() => import('./StoresGallery'));
const ExhibitionGallery = dynamic(() => import('./ExhibitionGallery'));
const AwardsGallery = dynamic(() => import('./AwardsGallery'));
const OfficeGallery = dynamic(() => import('./OfficeGallery'));
interface WSInfoSectionProps {
  showHeader?: boolean;
  mainClass?: string;
}
const WSInfoSection: React.FC<WSInfoSectionProps> = ({
  showHeader = true,
  mainClass = '',
}) => {
  const [activeTab, setActiveTab] = useState<string>('Manufacturing');

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <section
      id="wsInfoSection"
      className={`${styles['wscompany-wrpr']} ${mainClass ? styles[mainClass] : ''} bg-lightgrayColor py-10 md:py-20 !mt-0`}
    >
      <div className='container-fluid mx-auto'>
        {showHeader && (
          <div className='text-center mb-8'>
            <p className='font-pangrammedium text-font20 md:text-font24 tracking-wide text-secondarytext'>Why Choose Woodenstreet</p>
            <p className='font-pangramregular text-font13 md:text-font15 text-secondary600 tracking-wide mt-1'>India's Finest Furniture Brand</p>
            <span className='w-20 border border-primaryBg block mt-3 mx-auto'></span>
          </div>
        )}
        <ul className={`${styles['grid-list']} mb-7 mx-auto text-center !bg-white md:!bg-lightgrayColor`}>
          
          <li
            className={`${styles['ws-grid']} ${styles['Manufacturing-li']} ${activeTab === 'Manufacturing' ? styles.active : ''}`}
            onClick={() => handleTabClick('Manufacturing')}
          >
            Manufacturing Units
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Overviews-li']} ${activeTab === 'Overviews' ? styles.active : ''}`}
            onClick={() => handleTabClick('Overviews')}
          >
            Our Offices
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Packaging-li']} ${activeTab === 'Packaging' ? styles.active : ''}`}
            onClick={() => handleTabClick('Packaging')}
          >
            Logistics & Warehouses
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Stores-li']} ${activeTab === 'Stores' ? styles.active : ''}`}
            onClick={() => handleTabClick('Stores')}
          >
            Experience Stores
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Exhibition-li']} ${activeTab === 'Exhibition' ? styles.active : ''}`}
            onClick={() => handleTabClick('Exhibition')}
          >
            Exhibitions & Events
          </li>
          <li
            className={`${styles['ws-grid']} ${styles['Awards-li']} ${activeTab === 'Awards' ? styles.active : ''}`}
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
