import ComplaintForm from '@/components/complaint-form';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement } from 'react';

interface Props {
  isMobile: boolean;
}

const SupportPage: NextPageWithLayout<Props> = () => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  const hocHeadData = {
    meta: {
      title: 'Support | Wooden Street',
      description: `Need help? Fill out our support form and our team will get back to you shortly. We're here to assist you at Wooden Street.`,
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className="mobile-wrapper">
            <ComplaintForm />
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className="complaint-wrapper">
            <ComplaintForm />
          </div>
        </>
      )}
    </>
  );
};

SupportPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default SupportPage;
