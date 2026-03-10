import HocHead from '@/components/HOC/HocHead';
import ExperienceStores from '@/components/store/experience-stores';
import StoreBannermobile from '@/components/store/mobile/store-banner';
import ServicesStore from '@/components/store/services-store';
import StoreBanner from '@/components/store/store-banner';
import StoresText from '@/components/store/stores-details-content';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { ReactElement, useEffect, useRef } from 'react';
import styles from './style.module.scss';

import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import CustomizedSolutions from '@/components/store/CustomizedSolution';
import { apiService } from '@/services/ApiService';
import { generateOfflineFurniture } from '@/utils/schema';
import ShopYourFavorite from '@/components/store-city/shop-your-favorite';

interface props {
  data: any;
  isMobile: any;
  stores: any;
  storeList: any;
  cityMeta: any;
}

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');

  if (process.env.NEXT_PUBLIC_CACHE_PAGES) {
    ctx.res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=59'
    );
  }

  const type = 'information';
  const id = 78;

  // let apiRes: Response | null = null;
  // let storeRes: Response | null = null;

  // let apiResData: any = null;
  // let data: any = null;

  // let storeResData: any = null;
  // let stores: any = null;
  // let cityMeta: any = null;

  let data: any = null;
  let stores: any = null;
  let cityMeta: any = null;
  let storeList: any = null;
  // apiRes = await fetch(`${baseUrl}/information/${id}`);
  // storeRes = await fetch(`${baseUrl}/getCityStores`);
  try {
    // Fetch the information data using apiService
    const apiResData = await apiService.get(`${baseUrl}/information/${id}`);
    if (apiResData.code === 200) {
      data = apiResData.data;
    }

    const storeResData: any = await apiService.get(`${baseUrl}/getCityStores`);
    const storeResDatawithCount: any = await apiService.get(
      `${baseUrl}/getCityStoresWithCount`
    );

    if (storeResDatawithCount?.code === 200) {
      storeList = storeResDatawithCount?.data;
    }

    if (storeResData.code === 200) {
      stores = storeResData.data?.cities;
      cityMeta = storeResData.data?.cityMeta;
    }

    return {
      props: {
        type,
        id,
        data,
        error: null,
        isMobile,
        stores,
        storeList,
        cityMeta,
      },
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      props: {
        type: '',
        id: '',
        data: null,
        error: 'Failed to fetch product',
        isMobile,
        stores: null,
        storeList: null,
        cityMeta: null,
      },
    };
  }
};

const Store: NextPageWithLayout<props> = ({
  data,
  isMobile,
  stores,
  storeList,
}) => {
  const hasScrolledRef = useRef(false);

  const metaInfo = data?.description;

  const jsonLdData = generateOfflineFurniture();

  const hocHeadData = {
    meta: {
      title: metaInfo?.main_title,
      keyword: metaInfo?.meta_keyword,
      description: metaInfo?.meta_description,
    },
  };
  useEffect(() => {
    if (window.innerWidth <= 768 && !hasScrolledRef.current) {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        hasScrolledRef.current = true;
      });
    }
  }, []);
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <div className={styles['store-wrapper']}>
            <StoreBannermobile />
            <ExperienceStores
              stores={stores}
              cityList={storeList?.cities}
              isMobile={isMobile}
            />
            {/* <StoresOff /> */}
            <ShopYourFavorite />
            <ServicesStore />
            <StoresText data={data} />
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className={styles['store-wrapper']}>
            <StoreBanner />
            <ExperienceStores
              stores={stores}
              cityList={storeList?.cities}
              isMobile={isMobile}
            />
            <ShopYourFavorite />
            <CustomizedSolutions />
            <ServicesStore />
            <StoresText data={data} />
          </div>
        </>
      )}
      {jsonLdData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdData,
          }}
        />
      )}
    </>
  );
};

Store.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Store;
