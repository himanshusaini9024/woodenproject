import React, { ReactElement } from 'react';
import dynamic from 'next/dynamic';
const Layout = dynamic(() => import('@/layout/Layout'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
const Franchise = dynamic(() => import('@/components/franchise'));
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));

interface props {
  data: any;
}

const FranchisePage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title:
        'Furniture Franchise: Get Wooden Street Furniture Store Franchise in India',
      description:
        'Furniture store franchises of India Finest custom furniture brand. If you want to join hands with India’s fastest growing furniture brand, get in touch and let us know your requirements',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className="">
        <Franchise />
      </div>
    </>
  );
};

FranchisePage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default FranchisePage;
