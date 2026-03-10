import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement } from 'react';

import { NextPageWithLayout } from '@/types/NextPageWithLayout';

import CustStoryBanner from '@/components/customer-stories/customer-story-banner';

import HappyCustomer from '@/components/customer-stories/happy-customers';

import CustomerCategories from '@/components/customer-stories/customer-categories';

import NearestStore from '@/components/home/mobile/nearest-store-mobile';

import OffersMobile from '@/components/home/mobile/offers-mobile';

import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';
interface props {
  data: any;
}

const CustomerStories: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: `WoodenStreet Reviews & Ratings | Our Customer Experience of Woodenstreet`,
      description: `Check Out Woodenstreet's Customer Reviews & Ratings. Read online furniture shopping reviews given by our customers regarding shopping experience, products, customer service and more.`,
    },
  };

  const data = {
    mainData: {
      h3: "1M+ Satisfied Customers",
      h2: "Know What Our Customers Have to Say About Us",
      avgStar: 4.5,
      totalCount: "(74,517)",
    }
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className="cus-story-wrapper">
            <CustStoryBanner mainData={data?.mainData} />
            <HappyCustomer />
            <CustomerCategories />
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className="cus-story-wrapper">
            <CustStoryBanner mainData={data?.mainData} />
            <HappyCustomer />
            <CustomerCategories />
          </div>
        </>
      )}
    </>
  );
};

CustomerStories.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default CustomerStories;
