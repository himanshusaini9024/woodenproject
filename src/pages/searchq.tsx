import React, { ReactElement, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { useMediaQuery } from '@react-hook/media-query';
import { useSearchParams } from 'next/navigation';

import { AppDispatch } from '@/store';
const Layout = dynamic(() => import('@/layout/Layout'));
const Search = dynamic(() => import('@/components/search'));
import { getSearchProducts } from '@/store/features/commonSlice';
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
const BreadCrumb = dynamic(() => import('@/components/common/bread-crumb'));
const SearchError = dynamic(() => import('@/components/search/notFound'), {
  ssr: false,
});

const ErrorPage = () => {
  const [showData, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const params = useSearchParams();
  const search = params.get('search') ?? '';
  const breadcrumbs = [
    { label: 'Furniture', url: '/' },
    { label: 'Search', url: `/search?search=${search}` },
  ];
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  useEffect(() => {
    if (search) {
      fetchData();
    }
  }, [search]);
  const fetchData = async () => {
    setLoading(true);
    const src = search.replace('?type=search', '');
    const post = {
      search: src,
      sort: 'p.sort_order',
      categoryResult: true,
    };
    const result: any = await dispatch(getSearchProducts(post));
    if (result?.payload?.code == '200') {
      const data = result?.payload?.data?.data ?? result?.data?.data;
      if (data?.products?.length > 0) {
        const similar: any[] = [];
        const distance = data.products.filter((product: any) => {
          let name = product.name.split(' (')[0];
          name = name.split('-')[0];
          if (!similar.includes(name)) {
            similar.push(name);
            return product;
          }
        });
        const mixData: any[] = [];
        data?.category?.forEach((a: any) => {
          const product = distance.find(
            (x: any) => x.product_id === a.product_id
          );
          if (product) {
            product.category = a;
            mixData.push(product);
          }
        });
        setData(mixData);
      }
    }
    setLoading(false);
  };

  const hocHeadData = {
    meta: {
      title: `search - ${search}`,
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <BreadCrumb data={{ breadcrumbs: breadcrumbs }} />
      {showData?.length === 0 && !loading && <SearchError search={search} />}
      {(showData?.length > 0 || loading) && (
        <Search
          data={showData}
          search={search}
          isMobile={isMobile}
          isLoading={loading}
        />
      )}
    </>
  );
};

ErrorPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ErrorPage;
