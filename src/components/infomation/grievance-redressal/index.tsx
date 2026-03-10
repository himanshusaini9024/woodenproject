import React from 'react';
import dynamic from 'next/dynamic';

import styles from './style.module.scss';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
const BreadCrumb = dynamic(() => import('@/components/common/bread-crumb'));
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
import { useMediaQuery } from '@react-hook/media-query';

interface Props {
  data: any;
  isMobile: boolean;
}

const Grievance: NextPageWithLayout<Props> = ({ data }) => {
  const breadcrumbs = [
    { label: 'Home', url: '/' },
    { label: 'Grievance Redressal', url: '/grievance-redressal' },
  ];
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  return (
    <>
      <div className="grievanc-wrapper mobile-wrapper">
        <div className={styles['breadcrumb']}>
          <BreadCrumb data={{ breadcrumbs }} />
        </div>
        <div className="grievanc-rdsl-section">
          <div className="container-1240">
            {parseHtml(decodeHTMLEntities(data.description.description_new))}
          </div>
        </div>
      </div>
      {isMobile && (
        <>
          <NearestStore />
          <OffersMobile />
        </>
      )}
    </>
  );
};

export default Grievance;
