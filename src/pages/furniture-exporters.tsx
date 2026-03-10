import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement } from 'react';

import FurnitureExportPage from '@/components/furniture-export';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';

interface props {
  data: any;
}

const FurnitureExport: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const hocHeadData = {
    meta: {
      title: 'Export furniture | Export furniture online India – WoodenStreet',
      description:
        'Buy Export Furniture online at affordable prices. Shop for beds, cabinets and accessories. Enjoy discounts upto 60% on a wide variety of Export furniture.',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className="furniture-export bg-white">
        <FurnitureExportPage />
        {isMobile && (
          <>
            <NearestStore />
            <OffersMobile />
          </>
        )}
      </div>
    </>
  );
};

FurnitureExport.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default FurnitureExport;
