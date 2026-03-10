import React, { ReactElement } from 'react';
import dynamic from 'next/dynamic';
const Layout = dynamic(() => import('@/layout/Layout'));
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
const Banner = dynamic(() => import('@/components/furniture-packages/banner'));
const Packages = dynamic(
  () => import('@/components/furniture-packages/packages')
);
const Inquire = dynamic(
  () => import('@/components/furniture-packages/Inquire')
);
const Happycustomer = dynamic(
  () => import('@/components/furniture-packages/happy-customer')
);
const Whychoose = dynamic(
  () => import('@/components/furniture-packages/why-choose')
);
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
const Happycustomermobile = dynamic(
  () => import('@/components/furniture-packages/mobile/happy-customer-mobile')
);
const CitysliderMobile = dynamic(
  () => import('@/components/category/mobile/City-Slider/Cityslider')
);
import { useMediaQuery } from '@react-hook/media-query';

interface props {
  data: any;
}

const Furniturepackages: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: `Complete Home Furniture Package - Full House Furniture Upto 55% OFF @ Wooden Street`,
      description:
        'Full House Furniture: Get Complete Home Furniture Online in India at Best Prices. Explore Our Latest Furniture Packages Now &amp; Get the Best One for Your Home or Create Your Own Set.',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className="mobile-wrapper">
            <Banner />
            <Packages />
            <Inquire />
            <Happycustomermobile />
            <Whychoose />
            <NearestStore />
            <OffersMobile />
            <CitysliderMobile />
          </div>
        </>
      ) : (
        <>
          <div className="sofa-set-wrapper">
            <Banner />
            <Packages />
            <Inquire />
            <Happycustomer />
            <Whychoose />
          </div>
        </>
      )}
    </>
  );
};

Furniturepackages.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Furniturepackages;
