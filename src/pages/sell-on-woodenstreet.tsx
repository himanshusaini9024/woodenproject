import React, { ReactElement } from 'react';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import Sellonwoodenstreet from '@/components/sell-on-woodenstreet';
import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';
// const Sellonwoodenstreet = dynamic(
//   () => import('@/components/sell-on-woodenstreet')
// );
interface props {
  data: any;
}

const SellonwoodenstreetPage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title: 'Sell on Wooden Street - Register as Merchant Now',
      description:
        'Register & Grow your business today with best online home furniture and furnishing item selling platform for e-commerce solutions. Sell products Online and reach out to millions of customers with Wooden Street',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Sellonwoodenstreet />
    </>
  );
};

SellonwoodenstreetPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default SellonwoodenstreetPage;
