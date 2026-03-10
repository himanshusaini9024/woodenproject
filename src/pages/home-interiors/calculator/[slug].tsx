import { ReactElement, useState } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import HocHead from '@/components/HOC/HocHead';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import { GetServerSideProps } from 'next';
import { apiService } from '@/services/ApiService';
import Topsection from '@/components/interior-design/calculation-page/Topsection';
import LeftSideBlock from '@/components/interior-design/calculation-page/LeftSideBlock';
import EstimatedPriceCard from '@/components/interior-design/calculation-page/EstimatedPriceCard';
import BestSelling from '@/components/interior-design/calculation-page/BestSelling';
import { Params } from 'next/dist/shared/lib/router/utils/route-matcher';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const { slug } = ctx.params as Params;

  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const data: any = await apiService.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/designpage-calculator/${slug}`
    );
    if (data.code !== 200) {
      return { notFound: true };
    }
    return {
      props: {
        data: data?.data,
        isMobile,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

interface pageProps {
  isMobile: boolean;
  data: any;
}
const Page: NextPageWithLayout<pageProps> = ({ isMobile, data }) => {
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
      <div className=" bg-lightgrayColor py-6 md:py-14">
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
