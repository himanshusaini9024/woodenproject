import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { ReactElement } from 'react';
import styles from './style.module.scss';
import CustomizedSolutions from '@/components/store/CustomizedSolution';
import StoreBannermobile from '@/components/store/mobile/store-banner';
import { useMediaQuery } from '@react-hook/media-query';
import ServicesStore from '@/components/store/services-store';
import StoreBanner from '@/components/store/store-banner';
import StoresText from '@/components/store/stores-details-content';
import ShopYourFavorite from '@/components/store-city/shop-your-favorite';
const Store: NextPageWithLayout = () => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  return (
    <>
      {isMobile ? (
        <>
          <div className={styles['store-wrapper']}>
            <StoreBannermobile />
            {/* <ExperienceStores /> */}
            {/* <StoresOff /> */}
            <ServicesStore />
            <ShopYourFavorite />
            <StoresText />
          </div>
        </>
      ) : (
        <>
          <div className={styles['store-wrapper']}>
            <StoreBanner />
            {/* <ExperienceStores /> */}
            <ServicesStore />
            <ShopYourFavorite />
            <CustomizedSolutions />
            <StoresText />
          </div>
        </>
      )}
    </>
  );
};

Store.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default Store;
