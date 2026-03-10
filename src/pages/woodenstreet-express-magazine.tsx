import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import HocHead from '@/components/HOC/HocHead';
import WoodenstreetExpressMagazine from '@/components/static-pages/woodenstreet-express-magazine';

const WoodenstreetExpressMagazinePage: NextPageWithLayout = () => {
  const hocData = {
    meta: {
      title: 'Ideal Home Magazine featured Wooden Street',
      description:
        'Wooden Street got featured in the well known home and garden magazine Ideal homes. Check out what they had to say about the company and its vision',
    },
  };
  return (
    <>
      <HocHead seo={hocData} />
      <WoodenstreetExpressMagazine />
    </>
  );
};

WoodenstreetExpressMagazinePage.getLayout = function getLayout(
  page: ReactElement
) {
  return <Layout>{page}</Layout>;
};

export default WoodenstreetExpressMagazinePage;
