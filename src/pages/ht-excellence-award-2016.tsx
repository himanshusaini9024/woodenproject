import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import HtExeAwards from '@/components/static-pages/ht-exec-award';
import HocHead from '@/components/HOC/HocHead';

const HtExeAwardsPage: NextPageWithLayout = () => {
  const hocData = {
    meta: {
      title:
        'www.woodenstreet.com receives recognition at Excellence Award 2016',
      description:
        'Read www.woodenstreet.com receives recognition at Excellence Award 2016',
    },
  };

  return (
    <>
      <HocHead seo={hocData} />
      <HtExeAwards />
    </>
  );
};

HtExeAwardsPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default HtExeAwardsPage;
