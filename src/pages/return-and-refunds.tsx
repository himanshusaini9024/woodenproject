import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import ReturnAndRefunds from '@/components/return-and-refunds/return-and-refunds';

import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';

interface props {
  apiResData: any;
  isMobile: boolean;
}
const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');

  if (process.env.NEXT_PUBLIC_CACHE_PAGES) {
    ctx.res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=59'
    );
  }

  try {
    // const res = await fetch(`${baseUrl}/urlAlias/return-and-refunds`);
    const aliasData = await apiService.get(
      `${baseUrl}/urlAlias/return-and-refunds`
    );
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

    // const token = getCookie('woodenstreetUserAuthToken');
    // const headers = {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // };

    // apiRes = await fetch(`${baseUrl}/information/${id}`);
    const apiResData = await apiService.get(`${baseUrl}/information/${id}`);
    // if (apiRes) {
    //   apiResData = await apiRes.json();
    // }

    return {
      props: {
        apiResData,
        isMobile,
      },
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      props: {
        apiResData: null,
        isMobile,
      },
    };
  }
};

const ReturnRefunds: NextPageWithLayout<props> = ({ apiResData, isMobile }) => {
  // const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const metaInfo = apiResData?.data?.description;

  const hocHeadData = {
    meta: {
      title: parseHtml(decodeHTMLEntities(metaInfo.main_title)),
      description: metaInfo.meta_description,
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className="pay-policy-wrapper">
            <ReturnAndRefunds
              data={apiResData?.data?.description?.description_mobile}
            />
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className="pay-policy-wrapper">
            <ReturnAndRefunds
              data={apiResData?.data?.description?.description_new}
            />
          </div>
        </>
      )}
    </>
  );
};

ReturnRefunds.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ReturnRefunds;
