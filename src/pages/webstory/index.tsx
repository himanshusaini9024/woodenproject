import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import React, { ReactElement } from 'react';

import { apiService } from '@/services/ApiService';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import WebStoryCategoryPage from '@/components/webstory/WebStoryCategoryPage';
import HocHead from '@/components/HOC/HocHead';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const data: any = await apiService.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/webstory/index`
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

interface PageProps {
  isMobile: boolean;
  data: any;
}

const webstory: NextPageWithLayout<PageProps> = ({ isMobile, data }) => {
  return (
    <>
      <HocHead seo={data?.seo} />
      <WebStoryCategoryPage data={data} isMobile={isMobile} />
    </>
  );
};

webstory.getLayout = function getLayout(page: ReactElement, data: any) {
  const isMobile = data?.isMobile ?? false;
  // const currentData = data?.data;
  // const categoryInfo = currentData?.find((item: any) => item.component === 'category-info-footer');
  return (
    <Layout data={{ infoData: 'categoryInfo', isMobile: isMobile }}>
      {page}
    </Layout>
  );
};

export default webstory;
