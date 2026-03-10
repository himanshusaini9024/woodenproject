import Brand from '@/components/brands';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { capitalize } from '@/utils/common';
import type { GetServerSideProps } from 'next';
import dynamic from 'next/dynamic';
import { ParsedUrlQuery } from 'querystring';
import { ReactElement, useEffect, useState } from 'react';

const HocHead = dynamic(() => import('@/components/HOC/HocHead'));

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

interface Params extends ParsedUrlQuery {
  slug: string;
}

interface HomeProps {
  id: string;
  apiResData: any;
  slug: string;
  isMobile: boolean;
  error: string | null;
  page: number;
  limit: number;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const { slug, sort, order, page = 1, limit = 20 } = ctx.query as Params;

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

  if (slug === 'home') {
    return {
      redirect: {
        permanent: true,
        destination: '/',
      },
    };
  }
  try {
    // let apiRes: Response | null = null;
    let apiResData: any = null;

    apiResData = await apiService.get(
      `${baseUrl}/brands/${slug}?sort=${sort || 'brand_order'}&order=${order || 'DESC'}&page=${page}&limit=${limit}`
    );

    if (apiResData.code !== 200) {
      return {
        redirect: {
          destination: '/404',
          permanent: false,
        },
      };
    }

    return {
      props: {
        apiResData,
        slug,
        error: null,
        isMobile,
      },
    };
  } catch (error: any) {
    console.error('Error fetching brands:', error);
    if (error.code === 404) {
      return {
        notFound: true,
      };
    } else {
      return {
        props: {
          apiResData: null,
          slug: '',
          error: 'Failed to fetch brand',
          isMobile,
        },
      };
    }
  }
};

const BrandPage: NextPageWithLayout<HomeProps> = ({
  apiResData,
  isMobile,
  slug,
}) => {
  const [data, setData] = useState(apiResData.data);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sanitizedSlug = slug.replace(/&amp;/g, '&');
  const brandName = capitalize(sanitizedSlug.replaceAll('-', ' '));
  const hocHeadData = {
    meta: {
      title: apiResData?.data?.brandDetails?.meta_title?.trim() || `Buy ${apiResData?.data?.brandDetails?.brand_name} Premium Collections Available Online at Wooden Street`,
      description: apiResData?.data?.brandDetails?.meta_desc?.trim() || `Discover and shop ${apiResData?.data?.brandDetails?.brand_name} premium collections online at Wooden Street. Elevate your space with top-quality designs, crafted for style and comfort.`,
      keyword: apiResData?.data?.brandDetails?.meta_keyword?.trim(),
    },
  };
 

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq?.('track', 'PageView');
  }
  const loadMoreData = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const nextPage = page + 1;
      const response: any = await apiService.get(
        `${baseUrl}/brands/${slug}?sort=brand_order&order=DESC&page=${nextPage}&limit=20`
      );

      if (response.code === 200 && response.data?.length) {
        setData((prevData: any) => [...prevData, ...response.data]);
        setPage(nextPage);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error loading more data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 500 &&
        hasMore
      ) {
        loadMoreData();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page, loading, hasMore]);

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Brand
        data={data}
        isMobile={isMobile}
        brandName={brandName}
        slug={slug}
        loading={loading}
        hasMore={hasMore}
      />
    </>
  );
};

BrandPage.getLayout = function getLayout(page: ReactElement, data: any) {
  return <Layout data={data}>{page}</Layout>;
};

export default BrandPage;
