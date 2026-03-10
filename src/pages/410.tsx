import Layout from '@/layout/Layout';
import { ReactElement } from 'react';
import Error410Component from "@/components/410";
import HocHead from '@/components/HOC/HocHead';

const Error410Page = () => {

  const hocHeadData = {
    meta: {
      title: 'Wooden Street | Page 410 Not Found',
      description: `The page you're looking for has been permanently removed and is no longer available.`
    }
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Error410Component />
    </>
  );
};

Error410Page.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Error410Page;
