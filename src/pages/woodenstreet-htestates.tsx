import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import HocHead from '@/components/HOC/HocHead';
import WoodenstreetHtestates from '@/components/static-pages/woodenstreet-htestates';

const WoodenstreetHtestatesPage: NextPageWithLayout = () => {
  const hocData = {
    meta: {
      title: 'Ideal Home Magazine featured Wooden Street',
      description:
        'Wooden Street got featured in the well known home and garden magazine Ideal homes. Check out what they had to say about the company and its vision',
      keyword: null,
      robots: 'noodp, noydir',
    },
  };

  return (
    <>
      <HocHead seo={hocData} />
      <WoodenstreetHtestates />
    </>
  );
};

WoodenstreetHtestatesPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default WoodenstreetHtestatesPage;
