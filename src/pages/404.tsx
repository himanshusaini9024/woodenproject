import Error404Component from '@/components/404';
import Layout from '@/layout/Layout';
import { useRouter } from 'next/router';
import { ReactElement } from 'react';

import HocHead from '@/components/HOC/HocHead';
import { capitalize } from '@/utils/common';

const ErrorPage = () => {
  const router = useRouter();
  const asPath = router?.asPath || '';

  const pathSegments = asPath.split('/').filter(Boolean);
  const pageSlug = pathSegments[pathSegments.length - 1] || '';

  const isProductPage = asPath.toLowerCase().includes('/product/');

  const formattedTitle = capitalize(pageSlug.replaceAll('-', ' '));

  const productPage = {
    title: `${formattedTitle} | Page 404 Not Found`,
    description: `We have a better option for "${formattedTitle}". Discover similar products at Wooden Street.`,
  };

  const defaultPage = {
    title: 'Wooden Street | Page 404 Not Found',
    description:
      'The page you are looking for is unavailable. Explore our wide range of furniture and home décor at Wooden Street.',
  };

  const hocHeadData = {
    meta: isProductPage ? productPage : defaultPage,
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Error404Component />
    </>
  );
};

ErrorPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ErrorPage;
