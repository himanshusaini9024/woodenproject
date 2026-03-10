import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import TimesOfIndia from '@/components/static-pages/times-of-india';
import HocHead from '@/components/HOC/HocHead';

const AwardByTimesPage: NextPageWithLayout = () => {
  const hocHeadData = {
    meta: {
      title: 'www.woodenstreet.com receives TIMES ENTREPRENEURS 2016',
      description:
        'Read media news about www.woodenstreet.com receives TIMES ENTREPRENEURS 2016',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <TimesOfIndia />
    </>
  );
};

AwardByTimesPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default AwardByTimesPage;
