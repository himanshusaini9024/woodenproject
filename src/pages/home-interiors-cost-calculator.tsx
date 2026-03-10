'use client';

import { ReactElement, useState } from 'react';
import Layout from '@/layout/Layout';
import HocHead from '@/components/HOC/HocHead';
import Topsection from '@/components/interior-design/calculation-page/Topsection';
import LeftSideBlock from '@/components/interior-design/calculation-page/LeftSideBlock';
import EstimatedPriceCard from '@/components/interior-design/calculation-page/EstimatedPriceCard';
import BestSelling from '@/components/interior-design/calculation-page/BestSelling';
import { apiService } from '@/services/ApiService';
import { GetServerSideProps } from 'next';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
// import BreadCrumb from '@/components/common/bread-crumb';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isMobile = getDeviceFromHeaders(ctx.req.headers);

  try {
    const data = await apiService.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/designpage-calculator/home-interiors`
    );

    if (data.code !== 200) {
      return { notFound: true };
    }

    return {
      props: {
        isMobile: isMobile,
        data: data?.data,
      },
    };
  } catch (error) {
    console.error('getServerSideProps error:', error);
    return { notFound: true };
  }
};

const Page = ({ data, isMobile }: any) => {
  const [dataSelection, setDataSelection]: any = useState({
    type: null,
    measurements: {},
    materials: {},
    accessories: [],
  });
  return (
    <>
      <HocHead seo={data?.seo} />
      <Topsection data={data?.genericData} isMobile={isMobile} />
      <div className="bg-lightgrayColor py-6 md:py-14">
        {data?.selection && (
          <div className="container-fluid md:flex justify-between gap-10">
            <LeftSideBlock
              data={data?.selection}
              dataSelection={dataSelection}
              setDataSelection={setDataSelection}
            />
            <EstimatedPriceCard dataSelection={dataSelection} />
          </div>
        )}
      </div>
      <BestSelling bestSeller={data?.bestSeller} />
    </>
  );
};

Page.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Page;
