import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';
import { useMediaQuery } from '@react-hook/media-query';

import About from '@/components/about';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Layout from '@/layout/Layout';
import BreadCrumb from '@/components/common/bread-crumb';

interface Props {
  isFlutterApp: boolean;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isFlutterApp = ctx.query.app === "flutter";

  return {
    props: {
      isFlutterApp,
    },
  };
};

const AboutUs = ({ isFlutterApp }: Props) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const hocHeadData = {
    meta: {
      title: `About Wooden Street | Leading Furniture Brand in India`,
      description: `Discover Wooden Street - India’s top furniture brand with 30K+ unique product designs, 100+ stores & delivery in 300+ cities. Affordable luxury for every home.`,
    },
  };

  return (
    <>
      {!isFlutterApp && <HocHead seo={hocHeadData} />}
      {!isFlutterApp && <BreadCrumb addHome isSetPath />}
      <div className={`pay-policy-wrapper ${isFlutterApp ? 'flutter-disable-clicks' : ''}`}>
        <About />
      </div>

      {!isFlutterApp && isMobile && (
        <>
          <NearestStore />
          <OffersMobile />
        </>
      )}
    </>
  );
};

AboutUs.getLayout = function getLayout(page: ReactElement, data: any) {
  if (data?.isFlutterApp) {
    return <>{page}</>;   // No Layout for Flutter App
  }
  return <Layout>{page}</Layout>;
};

export default AboutUs;
