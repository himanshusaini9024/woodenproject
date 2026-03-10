import React, { ReactElement } from 'react';
import { useMediaQuery } from '@react-hook/media-query';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';

interface props {
  data: any;
}

const SitemapPage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: 'Woodenstreet Sitemap',
      description:
        "Woodenstreet sitemap with top categories like living room furniture, dining furniture, bedroom furniture' storage furniture' outdoor furniture, kids furniture.",
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />

      {isMobile ? (
        <>
          <div className="sitemap-wrapper">
            {/* <SiteMap /> */}
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className="sitemap-wrapper">{/* <SiteMap /> */}</div>
        </>
      )}
    </>
  );
};

SitemapPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default SitemapPage;
