import React, { ReactElement } from 'react';
import dynamic from 'next/dynamic';
import type { GetServerSideProps } from 'next';
const Career = dynamic(() => import('@/components/career'));
const Layout = dynamic(() => import('@/layout/Layout'));
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { apiService } from '@/services/ApiService';
interface props {
  data: any;
  apiResData: any;
}
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');
  const stores: any = null;

  if (process.env.NEXT_PUBLIC_CACHE_PAGES) {
    ctx.res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=59'
    );
  }

  try {
    // const res = await fetch(`${baseUrl}/urlAlias/${'careers'}`);
    const aliasData = await apiService.get(`${baseUrl}/urlAlias/${'careers'}`);
    // const aliasData = await res.json();

    if (aliasData.code !== 200) {
      return {
        redirect: {
          destination: '/404',
          permanent: false,
        },
      };
    }

    const { id } = aliasData.data as { id: string };

    // let apiRes: Response | null = null;
    // let apiResData: any = null;

    // apiRes = await fetch(`${baseUrl}/information/${id}`);
    const apiResData = await apiService.get(`${baseUrl}/information/${id}`);

    // if (apiRes) {
    //   apiResData = await apiRes.json();
    // }

    return {
      props: {
        id,
        apiResData,
        error: null,
        isMobile,
        stores,
      },
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      props: {
        id: '',
        apiResData: null,
        error: 'Failed to fetch product',
        isMobile,
        stores: null,
      },
    };
  }
};

const CareersPage: NextPageWithLayout<props> = ({
  apiResData,
  /* Destructure props here */
}) => {
  const metaInfo = apiResData.data.description;
  const hocHeadData = {
    meta: {
      title: metaInfo.main_title,
      description: metaInfo.meta_description,
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {/* <div className="container-1200  flex"> */}
      <Career />
      {/* </div> */}
    </>
  );
};

CareersPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default CareersPage;
