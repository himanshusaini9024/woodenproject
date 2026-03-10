import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Media from '@/components/media';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement } from 'react';

interface props {
  data: any;
}

const MediaPage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: 'Media Section for Wooden Street - Latest News About Furniture',
      description:
        'Real latest News, Updates, Stories and media information related to Wooden Furniture - Wooden Street',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <Media />
      {isMobile && (
        <>
          <NearestStore />
          <OffersMobile />
        </>
      )}
    </>
  );
};

MediaPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default MediaPage;
