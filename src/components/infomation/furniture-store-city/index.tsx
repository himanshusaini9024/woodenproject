import React, { ReactElement, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';

import { AppDispatch } from '@/store';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import Layout from '@/layout/Layout';
import Fixdirection from '@/components/store/mobile/fixdirection/Fixdirection';
import CustomerTestimonial from '../CustomerTestimonial/CustomerTestimonial';

// import StoreEvents from '@/components/store-city/store-events';
const OurCity = dynamic(() => import('@/components/store-city/StoreCity'));
const SeeInspires = dynamic(
  () => import('@/components/store-city/StoreVideos')
);
const StoreBanner = dynamic(
  () => import('@/components/store-city/StoreBanner')
);
// const StoresOff = dynamic(
//   () => import('@/components/store/mobile/stores-off')
// );
const ServicesStore = dynamic(
  () => import('@/components/store/services-store')
);
const ShopYourFavorite = dynamic(
  () => import('@/components/store-city/shop-your-favorite')
);
const StoresText = dynamic(
  () => import('@/components/store-city/StoreSeoContent')
);
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
const CustomizedSolutions = dynamic(
  () => import('@/components/store/CustomizedSolution')
);
// const CustomerStories = dynamic(
//   () => import('@/components/store-city/mobile/customer-stories')
// );
// const DiscoverLoving = dynamic(
//   () => import('@/components/store-city/discover-loving')
// );
const FurnitureStores = dynamic(
  () => import('@/components/store-city/furniture-stores'),
  { ssr: true }
);

interface Props {
  data: any;
  isMobile: boolean;
  storesData: any;
}

const StoreCity: NextPageWithLayout<Props> = ({
  data,
  isMobile,
  storesData,
}) => {
  const stores = storesData?.filter(
    (store: any) => store?.store_address?.length > 0
  );
  const [details, setDetails] = useState(storesData?.[0]?.details ?? {});
  const dispatch = useDispatch<AppDispatch>();
  const [videos, setVideos] = useState<any[]>([]);
  const pathname = usePathname();
  const city = data?.city
    ? data.city
    : pathname?.replaceAll('/furniture-store-', '');

  useEffect(() => {
    fetchStore(city);
  }, []);
  const fetchStore = async (city: string) => {
    try {
      const res = await dispatch(getStoreLocation({ pin: city, isCity: true }));
      if (res?.payload?.length > 0) {
        const rows = res?.payload;

        // 🎥 Collect video data
        setVideos(
          rows
            .map((row: any) =>
              row.video_key ? { videoId: row.video_key, title: row.title } : null
            )
            .filter(Boolean)
        );

        // // 🏬 Keep only stores with valid coordinates
        // const stores = rows.filter((store: any) => store.latitude && store.longitude);

        // 🔍 Find first store with matching city and bannertype=1
        const match = rows.find(
          (row: any) =>
            row.city?.toLowerCase() === city.toLowerCase() &&
            row.mid1_banner_image?.some((img: any) => img?.bannertype === "1")
        );

        // 🎯 Extract first bannertype=1 banner as details
        const detail =
          match?.mid1_banner_image?.find((img: any) => img?.bannertype === "1") ||
          {};

        setDetails(detail);
      }
    } catch (error) {
      console.error("handleSubmit ~ error:", error);
    }
  };

  return (
    <>
      {isMobile ? (
        <>
          <div className='store-wrapper'>
            <StoreBanner
              city={city}
              path={pathname}
              details={details}
              breadcrumbs={data?.breadcrumb}
            />
            <FurnitureStores
              city={city}
              stores={stores}
              desc={data?.description}
              isMobile={isMobile}
            />
            <ShopYourFavorite />
            <CustomizedSolutions />
            {/* <DiscoverLoving /> */}
            <ServicesStore />
            <OurCity />
            {/* <CustomerStories /> */}
            {videos.length > 0 && <SeeInspires videos={videos} />}
            {/* <StoresOff /> */}
            <StoresText data={data} />
            <NearestStore />
            <OffersMobile />
            <Fixdirection />
          </div>
        </>
      ) : (
        <>
          <div className='store-wrapper'>
            <StoreBanner
              city={city}
              path={pathname}
              details={details}
              breadcrumbs={data?.breadcrumb}
            />
            <FurnitureStores
              city={city}
              stores={stores}
              desc={data?.description}
              isMobile={isMobile}
            />
            <ShopYourFavorite />
            <CustomizedSolutions />
            {/* <DiscoverLoving /> */}
            <ServicesStore />
            {/* <GrandCelebration /> */}
            <OurCity />
            {data?.customerTestimonial?.reviews?.length && <CustomerTestimonial items={data?.customerTestimonial} />}
            {/* <StoreEvents /> */}
            {videos.length > 0 && <SeeInspires videos={videos} />}
            <StoresText data={data} />
          </div>
        </>
      )}
    </>
  );
};

StoreCity.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default StoreCity;
