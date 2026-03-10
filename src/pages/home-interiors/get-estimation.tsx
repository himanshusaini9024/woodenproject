import Layout from '@/layout/Layout';
import { NextPageWithLayout } from "@/types/NextPageWithLayout";
import { ReactElement } from 'react';

import GetEstimationQuiz from '@/components/interior-design/GetEstimationQuiz';
import HocHead from '@/components/HOC/HocHead';

const GetEstimation: NextPageWithLayout = () => {
  const hocHeadData = {
    meta: {
      title: `Get Interior Design Estimation | Wooden Street`,
      description: `Calculate the estimated cost of your home interior design with Wooden Street. Get instant price insights for modular kitchens, wardrobes, living rooms & full home interiors.`,
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />

      <GetEstimationQuiz />
    </>
  );
};

GetEstimation.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default GetEstimation;

