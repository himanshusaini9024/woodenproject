import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import HocHead from '@/components/HOC/HocHead';
import TimeLessHomesTrendy from '@/components/static-pages/timeless-homes-trendy-makeover-woodenstreet';

const TimeLessHomesTrendyPage: NextPageWithLayout = () => {
  const hocdata = {
    meta: {
      title: 'Timeless Homes Trendy Makeover Powered by WoodenStreet',
      description:
        'Living, Dining, Bedroom and Home Makeover by WoodenStreet in limited time and budget | Timeless Homes Trendy Makeover',
    },
  };

  return (
    <>
      <HocHead seo={hocdata} />
      <TimeLessHomesTrendy />
    </>
  );
};

TimeLessHomesTrendyPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default TimeLessHomesTrendyPage;
