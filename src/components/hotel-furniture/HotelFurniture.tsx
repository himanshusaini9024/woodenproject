import React from 'react';
import CustomerReview from './customer-review';
import Glimpse from './Glimpse';
import ClientLogo from './ClientLogo';
import Catalogue from './Catalogue';
import WSInfoSection from './ws-info';
import ContentCms from './content-cms';
import HappyWords from './happy-words';
import HowItWorks from './how-it-works';
import Manufacturer from './manufacturer';
import BannerSlider from './banner-slider';
import ModuleCategory from './module-category';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
//import BreadCrumb from '@/components/common/bread-crumb';
import HocHead from '@/components/HOC/HocHead';
import ProductCardSlider from './projects/ProductCardSlider';

export default function HotelFurniture({ data }: any) {
  return (
    <>
      <HocHead seo={data.seo} />
      {/* <div className="hidden md:block">
        <BreadCrumb addHome data={{ breadcrumbs: data.breadcrumbs }} />
      </div> */}
      <BannerSlider />
      <Manufacturer />
      <Glimpse data={data.allProjects} />
      <ClientLogo />
      <HowItWorks />
      <ModuleCategory />
      <ProductCardSlider products={data.products} />
      <WSInfoSection />
      <CustomerReview />
      <Catalogue />
      <ContentCms />
      <HappyWords />
      <NearestStore />
      <OffersMobile />
    </>
  );
}
