import ComplaintForm from '@/components/complaint-form';
import ComplaintFormMob from '@/components/complaint-form/mobile/complaint-form';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement } from 'react';

interface props {
  data: any;
}

const ComplaintFormPage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: `Complaint Form`,
      description: `Have an issue? Submit your complaint using our form, and we’ll work to resolve it quickly. We're here to help at Wooden Street.`,
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className="mobile-wrapper">
            <ComplaintFormMob />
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

ComplaintFormPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ComplaintFormPage;
