import React, { ReactElement, useState } from 'react';
import dynamic from 'next/dynamic';
const Layout = dynamic(() => import('@/layout/Layout'));
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
const Cta = dynamic(() => import('@/components/help-center/cta'));
const Faqs = dynamic(() => import('@/components/help-center/faqs'));
const SearchBox = dynamic(() => import('@/components/help-center/search-box'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';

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
  const hocHeadData = {
    meta: {
      title: 'Help Center | General FAQs | Wooden Street',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <section>
        <div className="container-1200">
          <div className="titleHead">Help Center</div>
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
