import React, { ReactElement, useEffect, useState } from 'react';
// import dynamic from 'next/dynamic';
import { useMediaQuery } from '@react-hook/media-query';
// const Cta = dynamic(() => import('@/components/help-center/cta'));
// const Faqs = dynamic(() => import('@/components/help-center/faqs'));
// const SearchBox = dynamic(() => import('@/components/help-center/search-box'));
// const Layout = dynamic(() => import('@/layout/Layout'));
// const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import SearchBox from '@/components/help-center/search-box';
import Faqs from '@/components/help-center/faqs';
import Cta from '@/components/help-center/cta';
import Layout from '@/layout/Layout';
import HocHead from '@/components/HOC/HocHead';

interface Props {
  // Define the props for your component here
}

const HelpCenterPage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [faqSearch, setFaqSearch] = useState('');
  const setSearch = (txt: string) => {
    setFaqSearch(txt);
  };

  useEffect(() => {
    document.body.className = document.body.className.replace(
      ' overflow-hidden',
      ''
    );
  }, []);

  const hocHeadData = {
    meta: {
      title: 'Help Center | General FAQs | Wooden Street',
      description:
        'Help Center: Get answers of your general FAQs related to products, purchasing, payment options, order tracking. | Wooden Street',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <section className="SupportDesk">
        <div className="container-1200">
          <h1 className="titleHead">Help Center</h1>
          {!isMobile && <SearchBox setSearch={setSearch} />}
          <Faqs
            isMobile={isMobile}
            faqSearch={faqSearch}
            setSearch={setSearch}
          />
          <Cta isMobile={isMobile} />
        </div>
      </section>
    </>
  );
};

HelpCenterPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default HelpCenterPage;
