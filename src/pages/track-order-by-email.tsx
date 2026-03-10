import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/router';
import { ReactElement, useEffect, useState } from 'react';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import { useSelector } from 'react-redux';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import TrackOrder from '@/components/track-your-order';
import TrackOrderDetails from '@/components/track-your-order/track-order';
import Layout from '@/layout/Layout';
interface props {
  data: any;
}

const TrackYourOrder: NextPageWithLayout<props> = () => {
  const router = useRouter();
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const token = getCookie('woodenstreetUserAuthToken');
    if (token || isUserAuthorized) {
      router.replace('/order-history');
    } else {
      setShouldRender(true);
    }
  }, [isUserAuthorized]);

  const hocHeadData = {
    meta: {
      title: 'Track Order by Email | Track Shipment | Wooden Street',
      description:
        'Track Your Order: Know how soon will you get the product delivered at your place. Write your order no. and Email ID and know where your furniture has reached. Get shipment alerts.',
    },
  };

  if (!shouldRender) return null;

  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <div className="mobile-wrapper">
          {!router?.query?.orderid ? (
            <TrackOrder />
          ) : (
            <TrackOrderDetails isMobile={isMobile} />
          )}
          <NearestStore />
          <OffersMobile />
        </div>
      ) : (
        <div className="track-order-wrapper">
          {router?.query?.orderid ? (
            <TrackOrderDetails isMobile={isMobile} />
          ) : (
            <TrackOrder />
          )}
        </div>
      )}
    </>
  );
};

TrackYourOrder.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default TrackYourOrder;
